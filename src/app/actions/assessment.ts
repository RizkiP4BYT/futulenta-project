'use server';

import { auth } from "@/auth";
import { prisma } from "@/app/lib/db";
import { GoogleGenAI } from "@google/genai"
import { revalidatePath } from "next/cache";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

const sendAIInstruction = async (content: string) => {
    const response = await ai.models.generateContent({
        model: content.includes("menganalisis") ? "gemini-2.5-pro" : "gemini-3-flash-preview",
        config: { responseMimeType: "application/json" },
        contents: content
    })
    return response
}

export async function generateQuestion() {
    const session = await auth()
    if (!session?.user?.id) throw new Error("Unauthorized");
    const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        include: { school: true, class: true }
    });
    console.log("otw")
    if (!user) throw new Error("User data not found");

    const userProfile = {
        school: user.school?.name || "Umum",
        birthDate: user.birthDate || "-",
        class: user.class?.name || "-",
        acheivements: user.achievements || [],
        goals: user.goals || []
    };
    
    const prompt = `Futulenta yang bertagline "Masa Depan Di Tangan Kita!" merupakan aplikasi berbasis web untuk
    melihat minat, bakat, dan potensi siswa dengan bantuan AI Generatif, guna untuk mengukur serta membentuk karakter siswa lebih baik lagi.
    Disini saya meminta untuk membuat 50 pertanyaan tes yang mendalam. Berikut adalah informasi pengguna yang dapat saya berikan
    Asal Sekolah: ${userProfile.school}
    Tanggal Lahir: ${userProfile.birthDate}
    Kelas: ${userProfile.class}
    Pencapaian ${userProfile.acheivements.join(", ")}
    Cita-Cita/Goals: ${userProfile.goals.join(", ")}

    Struktur pertanyaan harus terdiri dari 4 kategori:
    1. Personality (15 soal): Menggunakan tipe 'scale_1_10'.
    2. Interest & Passion (15 soal): Menggunakan tipe 'hybrid_choice'.
    3. Logic & Problem Solving (10 soal): Menggunakan tipe 'scenario'.
    4. Technical/Aspiration (10 soal): Menggunakan tipe 'essay'.

    Hasilkan output dalam format JSON murni:
    {
    "sections": [
        {
        "id": "p1/i1/l1/t1",
        "title": "string",
        "subtitle": "string",
        "questions": [
            { "id": "string", "type": "scale_1_10 | hybrid_choice | scenario | essay", "category": "string", "text": "string", "labels": { "start": "string", "end": "string" }, "options": ["string"] }
        ]
        }
    ]
    }`

    try {
        const response = await sendAIInstruction(prompt)
        return JSON.parse(response!)
    } catch (error) {
        console.error("Terjadi kesalahan pada saat melakukan prompt ke Gemini:", error)
        return { error: "AI gagal membuat pertanyaan. Coba lagi nanti." };
    }
}

export async function submitAssessment(answers: any) {
    const session = await auth()
    if (!session?.user?.id) throw new Error("Unauthorized");
    const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        include: { school: true, class: true }
    });

    if (!user) throw new Error("User data not found");

    const userProfile = {
        school: user.school?.name || "Umum",
        birthDate: user.birthDate || "-",
        class: user.class?.name || "-",
        acheivements: user.achievements || [],
        goals: user.goals || []
    };

    const prompt = `Futulenta yang bertagline "Masa Depan Di Tangan Kita!" merupakan aplikasi berbasis web untuk
    melihat minat, bakat, dan potensi siswa dengan bantuan AI Generatif, guna untuk mengukur serta membentuk karakter siswa lebih baik lagi.
    Disini saya meminta anda untuk menganalisis jawaban tes yang sudah dikerjakan oleh pengguna dengan format JSON yang akan saya lampirkan.
    Berikut adalah informasi pengguna yang dapat saya berikan:
    Asal Sekolah: ${userProfile.school}
    Tanggal Lahir: ${userProfile.birthDate}
    Kelas: ${userProfile.class}
    Pencapaian ${userProfile.acheivements.join(", ")}
    Cita-Cita/Goals: ${userProfile.goals.join(", ")}

    Data Jawaban: ${JSON.stringify(answers)}

    Berikan analisis mendalam dalam format JSON yang sesuai dengan skema database:
    {
        "personality": ["tag1", "tag2", "tag3", "tag4"],
        "iqScore": number,
        "interest": "string (bidang minat utama)",
        "summary": "string (minimal 3 paragraf analisis)",
        "careerMatches": ["profesi1", "profesi2", "profesi3"],
        "strengths": ["string", ...],
        "weaknesses": ["string", ...],
        "advice": ["string", ...]
    }
    `

    try {
        const user = await prisma.user.findUnique({ where: { id: session.user.id } });
        const result = await sendAIInstruction(prompt)

        const analysis = JSON.parse(result.text!);
        await prisma.$transaction([
            prisma.assessment.create({
                data: {
                    userId: session.user.id,
                    testData: answers,
                    personality: analysis.personality,
                    iqScore: analysis.iqScore,
                    summary: analysis.summary,
                    careerMatches: analysis.careerMatches,
                    strengths: analysis.strengths,
                    weaknesses: analysis.weaknesses,
                    advice: analysis.advice
                }
            }),

            prisma.user.update({
                where: { id: session.user.id },
                data: {
                    hasCompletedTest: true,
                    iqScore: analysis.iqScore,
                    interest: analysis.interest,
                    personality: analysis.personality
                }
            })
        ]);

        revalidatePath("/student/dashboard");
        return { success: true };

    } catch (error) {
        console.error("Gemini Error:", error);
        return { error: "AI gagal menganalisis jawaban. Coba lagi nanti." };
    }
}