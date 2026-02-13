import { GoogleGenAI } from "@google/genai"

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

const sendAIInstruction = async (content: string) => {
    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        config: { responseMimeType: "application/json" },
        contents: content
    })
    return response
}
const response = await sendAIInstruction(`Futulenta yang bertagline "Masa Depan Di Tangan Kita!" merupakan aplikasi berbasis web untuk
    melihat minat, bakat, dan potensi siswa dengan bantuan AI Generatif, guna untuk mengukur serta membentuk karakter siswa lebih baik lagi.
    Disini saya meminta untuk membuat 50 pertanyaan tes yang mendalam. Berikut adalah informasi pengguna yang dapat saya berikan
    Asal Sekolah: SMK Muhammadiyah 1 Palembang
    Tanggal Lahir: 24-10-2007
    Kelas: 12
    Pencapaian: Finalis LKS Nasional Cloud Computing, Ketua Bidang PIP PR IPM SMK Muhammadiyah 1 Palembang
    Cita-Cita/Goals: Software Developer, Game Developer, Public Figure

    Struktur pertanyaan harus terdiri dari 4 kategori:
    1. Personality (15 soal): Menggunakan tipe 'scale_1_10'.
    2. Interest & Passion (15 soal): Menggunakan tipe 'hybrid_choice'.
    3. Logic & Problem Solving (10 soal): Menggunakan tipe 'scenario'.
    4. Technical/Aspiration (10 soal): Menggunakan tipe 'essay'.

    Hasilkan output dalam format JSON murni:
    {
    "sections": [
        {
        "id": "string",
        "title": "string",
        "subtitle": "string",
        "questions": [
            { "id": "string", "type": "scale_1_10 | hybrid_choice | scenario | essay", "category": "string", "text": "string", "labels": { "start": "string", "end": "string" }, "options": ["string"] }
        ]
        }
    ]
    }`)
console.log(response.text)