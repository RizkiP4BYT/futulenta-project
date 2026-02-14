'use server';

import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/db";
import { GoogleGenAI } from "@google/genai"
import { revalidatePath } from "next/cache";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

const sendAIInstruction = async (content: string) => {
    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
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
        // Dummy (Jaga-jaga biar ga limit)
        // const response = {
        //     text: {
        //         "sections": [
        //             {
        //                 "id": "p1",
        //                 "title": "Personality Assessment",
        //                 "subtitle": "Mengukur karakteristik dasar dan kecenderungan perilaku Anda.",
        //                 "questions": [
        //                     {
        //                         "id": "p1_1",
        //                         "type": "scale_1_10",
        //                         "category": "Personality",
        //                         "text": "Seberapa nyaman Anda bekerja dalam tekanan deadline yang ketat?",
        //                         "labels": {
        //                             "start": "Sangat Tidak Nyaman",
        //                             "end": "Sangat Nyaman"
        //                         },
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "p1_2",
        //                         "type": "scale_1_10",
        //                         "category": "Personality",
        //                         "text": "Seberapa besar keinginan Anda untuk memimpin sebuah tim dalam proyek sekolah?",
        //                         "labels": {
        //                             "start": "Sangat Rendah",
        //                             "end": "Sangat Tinggi"
        //                         },
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "p1_3",
        //                         "type": "scale_1_10",
        //                         "category": "Personality",
        //                         "text": "Seberapa teliti Anda dalam memeriksa kembali pekerjaan teknis yang sudah selesai?",
        //                         "labels": {
        //                             "start": "Sangat Ceroboh",
        //                             "end": "Sangat Teliti"
        //                         },
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "p1_4",
        //                         "type": "scale_1_10",
        //                         "category": "Personality",
        //                         "text": "Seberapa mudah Anda beradaptasi dengan perubahan teknologi yang sangat cepat?",
        //                         "labels": {
        //                             "start": "Sangat Sulit",
        //                             "end": "Sangat Mudah"
        //                         },
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "p1_5",
        //                         "type": "scale_1_10",
        //                         "category": "Personality",
        //                         "text": "Seberapa besar empati Anda terhadap kegagalan yang dialami rekan satu tim?",
        //                         "labels": {
        //                             "start": "Apatis",
        //                             "end": "Sangat Empati"
        //                         },
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "p1_6",
        //                         "type": "scale_1_10",
        //                         "category": "Personality",
        //                         "text": "Seberapa mandiri Anda dalam mempelajari modul TJKT yang belum diajarkan guru?",
        //                         "labels": {
        //                             "start": "Sangat Bergantung",
        //                             "end": "Sangat Mandiri"
        //                         },
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "p1_7",
        //                         "type": "scale_1_10",
        //                         "category": "Personality",
        //                         "text": "Seberapa jujur Anda saat melakukan kesalahan dalam konfigurasi jaringan?",
        //                         "labels": {
        //                             "start": "Cenderung Menutup Diri",
        //                             "end": "Sangat Jujur"
        //                         },
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "p1_8",
        //                         "type": "scale_1_10",
        //                         "category": "Personality",
        //                         "text": "Seberapa besar tingkat kesabaran Anda saat menghadapi troubleshoot yang rumit?",
        //                         "labels": {
        //                             "start": "Sangat Tidak Sabar",
        //                             "end": "Sangat Sabar"
        //                         },
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "p1_9",
        //                         "type": "scale_1_10",
        //                         "category": "Personality",
        //                         "text": "Seberapa sering Anda merasa antusias untuk mencoba hal baru di luar zona nyaman?",
        //                         "labels": {
        //                             "start": "Jarang",
        //                             "end": "Selalu"
        //                         },
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "p1_10",
        //                         "type": "scale_1_10",
        //                         "category": "Personality",
        //                         "text": "Seberapa konsisten Anda dalam menjaga rutinitas belajar setiap hari?",
        //                         "labels": {
        //                             "start": "Sangat Tidak Konsisten",
        //                             "end": "Sangat Konsisten"
        //                         },
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "p1_11",
        //                         "type": "scale_1_10",
        //                         "category": "Personality",
        //                         "text": "Seberapa berani Anda menyuarakan pendapat saat diskusi kelas di SMK Muhammadiyah 1?",
        //                         "labels": {
        //                             "start": "Sangat Pemalu",
        //                             "end": "Sangat Berani"
        //                         },
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "p1_12",
        //                         "type": "scale_1_10",
        //                         "category": "Personality",
        //                         "text": "Seberapa besar komitmen Anda terhadap janji yang telah dibuat?",
        //                         "labels": {
        //                             "start": "Rendah",
        //                             "end": "Sangat Tinggi"
        //                         },
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "p1_13",
        //                         "type": "scale_1_10",
        //                         "category": "Personality",
        //                         "text": "Seberapa mampu Anda tetap fokus saat lingkungan kerja sedang bising?",
        //                         "labels": {
        //                             "start": "Mudah Terdestruksi",
        //                             "end": "Sangat Fokus"
        //                         },
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "p1_14",
        //                         "type": "scale_1_10",
        //                         "category": "Personality",
        //                         "text": "Seberapa sering Anda mendahulukan kepentingan kelompok di atas kepentingan pribadi?",
        //                         "labels": {
        //                             "start": "Jarang Sekali",
        //                             "end": "Sangat Sering"
        //                         },
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "p1_15",
        //                         "type": "scale_1_10",
        //                         "category": "Personality",
        //                         "text": "Seberapa optimistis Anda bahwa cita-cita Anda akan tercapai?",
        //                         "labels": {
        //                             "start": "Pesimis",
        //                             "end": "Sangat Optimis"
        //                         },
        //                         "options": null
        //                     }
        //                 ]
        //             },
        //             {
        //                 "id": "i1",
        //                 "title": "Interest & Passion",
        //                 "subtitle": "Menemukan bidang yang benar-benar Anda cintai.",
        //                 "questions": [
        //                     {
        //                         "id": "i1_1",
        //                         "type": "hybrid_choice",
        //                         "category": "Interest",
        //                         "text": "Manakah bidang teknologi yang paling menarik bagi Anda saat ini?",
        //                         "options": [
        //                             "Keamanan Siber",
        //                             "Administrasi Server",
        //                             "Cloud Computing",
        //                             "IoT & Robotik",
        //                             "Lainnya"
        //                         ]
        //                     },
        //                     {
        //                         "id": "i1_2",
        //                         "type": "hybrid_choice",
        //                         "category": "Interest",
        //                         "text": "Apa yang paling Anda sukai saat praktikum di kelas X TJKT 1?",
        //                         "options": [
        //                             "Krimping Kabel LAN",
        //                             "Konfigurasi Router",
        //                             "Instalasi OS",
        //                             "Troubleshooting Software",
        //                             "Lainnya"
        //                         ]
        //                     },
        //                     {
        //                         "id": "i1_3",
        //                         "type": "hybrid_choice",
        //                         "category": "Interest",
        //                         "text": "Bagaimana Anda menghabiskan waktu luang?",
        //                         "options": [
        //                             "Bermain Game Online",
        //                             "Mempelajari Coding",
        //                             "Membongkar Perangkat Keras",
        //                             "Menonton Video Edukasi",
        //                             "Lainnya"
        //                         ]
        //                     },
        //                     {
        //                         "id": "i1_4",
        //                         "type": "hybrid_choice",
        //                         "category": "Interest",
        //                         "text": "Kompetisi apa yang paling ingin Anda ikuti?",
        //                         "options": [
        //                             "LKS Jaringan",
        //                             "E-Sports",
        //                             "Olimpiade Sains",
        //                             "Karya Tulis Ilmiah",
        //                             "Lainnya"
        //                         ]
        //                     },
        //                     {
        //                         "id": "i1_5",
        //                         "type": "hybrid_choice",
        //                         "category": "Interest",
        //                         "text": "Jika diminta membuat proyek, Anda lebih memilih peran sebagai:",
        //                         "options": [
        //                             "Technical Leader",
        //                             "Designer/Dokumentator",
        //                             "Programmer/Eksekutor",
        //                             "Tester/Quality Control",
        //                             "Lainnya"
        //                         ]
        //                     },
        //                     {
        //                         "id": "i1_6",
        //                         "type": "hybrid_choice",
        //                         "category": "Interest",
        //                         "text": "Media belajar mana yang paling efektif bagi Anda?",
        //                         "options": [
        //                             "Buku Cetak/Modul",
        //                             "Video YouTube",
        //                             "Praktik Langsung",
        //                             "Diskusi Kelompok",
        //                             "Lainnya"
        //                         ]
        //                     },
        //                     {
        //                         "id": "i1_7",
        //                         "type": "hybrid_choice",
        //                         "category": "Interest",
        //                         "text": "Lingkungan kerja ideal menurut Anda adalah:",
        //                         "options": [
        //                             "Kantor Startup yang Dinamis",
        //                             "Instansi Pemerintah yang Stabil",
        //                             "Bekerja Remote dari Rumah",
        //                             "Menjadi Wirausaha Sendiri",
        //                             "Lainnya"
        //                         ]
        //                     },
        //                     {
        //                         "id": "i1_8",
        //                         "type": "hybrid_choice",
        //                         "category": "Interest",
        //                         "text": "Tokoh inspiratif yang paling Anda kagumi berasal dari bidang:",
        //                         "options": [
        //                             "Teknologi (Elon Musk/Bill Gates)",
        //                             "Agama/Sosial",
        //                             "Seni/Kreatif",
        //                             "Olahraga",
        //                             "Lainnya"
        //                         ]
        //                     },
        //                     {
        //                         "id": "i1_9",
        //                         "type": "hybrid_choice",
        //                         "category": "Interest",
        //                         "text": "Pencapaian 'one' dan 'two' Anda lebih banyak dipengaruhi oleh:",
        //                         "options": [
        //                             "Kerja Keras Sendiri",
        //                             "Dukungan Guru/Orang Tua",
        //                             "Kolaborasi Teman",
        //                             "Keberuntungan",
        //                             "Lainnya"
        //                         ]
        //                     },
        //                     {
        //                         "id": "i1_10",
        //                         "type": "hybrid_choice",
        //                         "category": "Interest",
        //                         "text": "Sisi mana dari TJKT yang membuat Anda penasaran?",
        //                         "options": [
        //                             "Cara kerja Internet Global",
        //                             "Mencegah Hacker",
        //                             "Membangun Data Center",
        //                             "Kecerdasan Buatan (AI)",
        //                             "Lainnya"
        //                         ]
        //                     },
        //                     {
        //                         "id": "i1_11",
        //                         "type": "hybrid_choice",
        //                         "category": "Interest",
        //                         "text": "Apakah Anda lebih suka memperbaiki barang rusak atau membuat barang baru?",
        //                         "options": [
        //                             "Memperbaiki (Reparasi)",
        //                             "Membuat (Inovasi)",
        //                             "Keduanya Seimbang",
        //                             "Hanya Menggunakan",
        //                             "Lainnya"
        //                         ]
        //                     },
        //                     {
        //                         "id": "i1_12",
        //                         "type": "hybrid_choice",
        //                         "category": "Interest",
        //                         "text": "Topik diskusi apa yang paling membuat Anda bersemangat?",
        //                         "options": [
        //                             "Gadget Terbaru",
        //                             "Isu Sosial & Masyarakat",
        //                             "Strategi Game",
        //                             "Masa Depan Teknologi",
        //                             "Lainnya"
        //                         ]
        //                     },
        //                     {
        //                         "id": "i1_13",
        //                         "type": "hybrid_choice",
        //                         "category": "Interest",
        //                         "text": "Apa motivasi utama Anda bersekolah di SMK Muhammadiyah 1?",
        //                         "options": [
        //                             "Langsung Kerja",
        //                             "Melanjutkan Kuliah",
        //                             "Mencari Skill Spesifik",
        //                             "Keinginan Orang Tua",
        //                             "Lainnya"
        //                         ]
        //                     },
        //                     {
        //                         "id": "i1_14",
        //                         "type": "hybrid_choice",
        //                         "category": "Interest",
        //                         "text": "Bahasa pemrograman atau alat apa yang ingin Anda kuasai?",
        //                         "options": [
        //                             "Python/C++",
        //                             "Cisco/Mikrotik Command",
        //                             "Linux Terminal",
        //                             "Web Development Tools",
        //                             "Lainnya"
        //                         ]
        //                     },
        //                     {
        //                         "id": "i1_15",
        //                         "type": "hybrid_choice",
        //                         "category": "Interest",
        //                         "text": "Apa yang paling ingin Anda sumbangkan untuk masyarakat?",
        //                         "options": [
        //                             "Aplikasi Bermanfaat",
        //                             "Internet Gratis/Murah",
        //                             "Edukasi Teknologi",
        //                             "Layanan Service Komputer",
        //                             "Lainnya"
        //                         ]
        //                     }
        //                 ]
        //             },
        //             {
        //                 "id": "l1",
        //                 "title": "Logic & Problem Solving",
        //                 "subtitle": "Uji kemampuan berpikir kritis dan solusi sistematis Anda.",
        //                 "questions": [
        //                     {
        //                         "id": "l1_1",
        //                         "type": "scenario",
        //                         "category": "Logic",
        //                         "text": "Seluruh komputer di Lab TJKT mendadak tidak bisa akses internet, padahal lampu indikator modem menyala hijau. Apa langkah pertama yang Anda lakukan?",
        //                         "options": [
        //                             "Mengecek kabel LAN satu per satu",
        //                             "Melakukan Ping ke Gateway di CMD",
        //                             "Mematikan paksa semua komputer",
        //                             "Menunggu instruksi guru"
        //                         ]
        //                     },
        //                     {
        //                         "id": "l1_2",
        //                         "type": "scenario",
        //                         "category": "Logic",
        //                         "text": "Anda diberikan 3 sakelar di luar ruangan dan 3 bohlam di dalam ruangan tertutup. Bagaimana cara mengetahui sakelar mana untuk bohlam mana dengan hanya satu kali masuk ruangan?",
        //                         "options": [
        //                             "Nyalakan dua sakelar, tunggu, matikan satu, lalu masuk",
        //                             "Nyalakan semua sakelar secara bergantian",
        //                             "Menebak berdasarkan urutan kabel",
        //                             "Tidak mungkin dilakukan"
        //                         ]
        //                     },
        //                     {
        //                         "id": "l1_3",
        //                         "type": "scenario",
        //                         "category": "Logic",
        //                         "text": "Seorang klien ingin membangun jaringan Wifi di gedung 3 lantai dengan budget terbatas. Solusi paling efisien adalah:",
        //                         "options": [
        //                             "Memasang 1 router paling mahal di lantai 2",
        //                             "Memasang Access Point murah di setiap lantai dengan kabel backbone",
        //                             "Hanya menggunakan satu modem provider",
        //                             "Menyarankan klien menambah budget dulu"
        //                         ]
        //                     },
        //                     {
        //                         "id": "l1_4",
        //                         "type": "scenario",
        //                         "category": "Logic",
        //                         "text": "Dalam sebuah antrean data (Queue), data yang masuk pertama akan keluar pertama. Jika urutan data adalah A, B, C, lalu D masuk, manakah yang keluar terakhir?",
        //                         "options": [
        //                             "A",
        //                             "B",
        //                             "C",
        //                             "D"
        //                         ]
        //                     },
        //                     {
        //                         "id": "l1_5",
        //                         "type": "scenario",
        //                         "category": "Logic",
        //                         "text": "Anda menemukan flashdisk teman yang tertinggal, namun di dalamnya terdapat file jawaban ujian. Apa tindakan Anda?",
        //                         "options": [
        //                             "Mengambil filenya untuk belajar",
        //                             "Mengembalikan tanpa membuka file",
        //                             "Memberitahu teman lain tentang file tersebut",
        //                             "Menghapus filenya agar dia tidak curang"
        //                         ]
        //                     },
        //                     {
        //                         "id": "l1_6",
        //                         "type": "scenario",
        //                         "category": "Logic",
        //                         "text": "Jika 'KOMPUTER' dikodekan menjadi 'LPNQVUES', maka 'JARINGAN' dikodekan menjadi?",
        //                         "options": [
        //                             "KBSJOHBO",
        //                             "KBTJOHBO",
        //                             "LCTKPHCP",
        //                             "KBSIOHBO"
        //                         ]
        //                     },
        //                     {
        //                         "id": "l1_7",
        //                         "type": "scenario",
        //                         "category": "Logic",
        //                         "text": "Anda sedang presentasi lalu laptop tiba-tiba mati total (Blue Screen). Bagaimana reaksi Anda di depan audiens?",
        //                         "options": [
        //                             "Panik dan meminta maaf",
        //                             "Tetap tenang dan melanjutkan penjelasan secara lisan",
        //                             "Langsung duduk dan berhenti",
        //                             "Menyalahkan perangkat"
        //                         ]
        //                     },
        //                     {
        //                         "id": "l1_8",
        //                         "type": "scenario",
        //                         "category": "Logic",
        //                         "text": "Sebuah PC sering Restart sendiri setiap 15 menit. Berdasarkan logika hardware, apa kemungkinan penyebab utamanya?",
        //                         "options": [
        //                             "Monitor rusak",
        //                             "Overheat pada Processor",
        //                             "Keyboard kotor",
        //                             "Mouse tidak terdeteksi"
        //                         ]
        //                     },
        //                     {
        //                         "id": "l1_9",
        //                         "type": "scenario",
        //                         "category": "Logic",
        //                         "text": "Manakah yang lebih efisien: Mengirim data 1GB lewat satu kabel cepat, atau dibagi ke 4 kabel lambat secara bersamaan?",
        //                         "options": [
        //                             "Satu kabel cepat",
        //                             "4 kabel lambat (Parallel)",
        //                             "Keduanya sama saja",
        //                             "Tergantung jarak"
        //                         ]
        //                     },
        //                     {
        //                         "id": "l1_10",
        //                         "type": "scenario",
        //                         "category": "Logic",
        //                         "text": "Anda diminta mengurutkan 100 kabel yang berantakan. Strategi apa yang paling cepat?",
        //                         "options": [
        //                             "Labeling satu per satu dari awal",
        //                             "Metode Divide and Conquer (Bagi dua kelompok)",
        //                             "Menarik satu kabel secara acak",
        //                             "Meminta orang lain mengerjakan"
        //                         ]
        //                     }
        //                 ]
        //             },
        //             {
        //                 "id": "t1",
        //                 "title": "Technical & Aspiration",
        //                 "subtitle": "Visi masa depan dan penguasaan teknis mendalam.",
        //                 "questions": [
        //                     {
        //                         "id": "t1_1",
        //                         "type": "essay",
        //                         "category": "Aspiration",
        //                         "text": "Jelaskan bagaimana 'dream 1' Anda dapat memberikan manfaat bagi alumni SMK Muhammadiyah 1 Palembang.",
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "t1_2",
        //                         "type": "essay",
        //                         "category": "Technical",
        //                         "text": "Menurut pendapat Anda, teknologi apa yang akan menggantikan peran kabel fisik di masa depan?",
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "t1_3",
        //                         "type": "essay",
        //                         "category": "Aspiration",
        //                         "text": "Apa langkah konkret yang sudah Anda lakukan minggu ini untuk mendekati 'dream 2'?",
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "t1_4",
        //                         "type": "essay",
        //                         "category": "Technical",
        //                         "text": "Jika Anda memiliki sumber daya tak terbatas, sistem komputer seperti apa yang ingin Anda bangun?",
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "t1_5",
        //                         "type": "essay",
        //                         "category": "Technical",
        //                         "text": "Jelaskan kaitan antara pencapaian 'one' Anda dengan minat Anda di bidang TJKT.",
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "t1_6",
        //                         "type": "essay",
        //                         "category": "Aspiration",
        //                         "text": "Dimana Anda melihat diri Anda dalam 5 tahun setelah lulus dari SMK Muhammadiyah 1?",
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "t1_7",
        //                         "type": "essay",
        //                         "category": "Technical",
        //                         "text": "Bagaimana AI Generatif seperti Futulenta dapat membantu siswa TJKT dalam belajar jaringan?",
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "t1_8",
        //                         "type": "essay",
        //                         "category": "Aspiration",
        //                         "text": "Apa tantangan terbesar yang Anda hadapi sebagai siswa kelas X TJKT 1 dan bagaimana cara mengatasinya?",
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "t1_9",
        //                         "type": "essay",
        //                         "category": "Technical",
        //                         "text": "Deskripsikan satu masalah teknis paling sulit yang pernah Anda selesaikan.",
        //                         "options": null
        //                     },
        //                     {
        //                         "id": "t1_10",
        //                         "type": "essay",
        //                         "category": "Aspiration",
        //                         "text": "Apa pesan yang ingin Anda sampaikan kepada diri Anda di masa depan tentang perjuangan hari ini?",
        //                         "options": null
        //                     }
        //                 ]
        //             }
        //         ]
        //     }
        // }
        // console.log(JSON.parse(response.text!))
        return response.text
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
        name: user.name,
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
    Nama: ${userProfile.name}
    Asal Sekolah: ${userProfile.school}
    Tanggal Lahir: ${userProfile.birthDate}
    Kelas: ${userProfile.class}
    Pencapaian ${userProfile.acheivements.join(", ")}
    Cita-Cita/Goals: ${userProfile.goals.join(", ")}

    Data Jawaban: ${JSON.stringify(answers)}

    Berikan analisis mendalam dalam format JSON yang sesuai dengan skema database dengan bahasa indonesia:
    {
        "personality": ["tag1", "tag2", "tag3", "tag4"],
        "iqScore": number,
        "interest": "string (bidang minat utama)",
        "summary": "string (minimal 3 paragraf analisis dan gunakan 'kamu' sebagai pemanggil)",
        "careerMatches": ["profesi1", "profesi2", "profesi3"],
        "strengths": ["string", ...],
        "weaknesses": ["string", ...],
        "advice": ["string", ...]
    }
    `

    try {
        const user = await prisma.user.findUnique({ where: { id: session.user.id } });
        // const result = await sendAIInstruction(prompt)


        // const analysis = JSON.parse(result.text!);
        console.log(answers)
        const analysis = {
            personality: ["Logis", "Teknikal", "Praktis", "Santai"],
            iqScore: 108,
            interest: "Teknologi Jaringan dan Komputasi Awan (Cloud Computing)",
            summary: "Berdasarkan hasil analisis, kamu menunjukkan potensi yang sangat kuat dalam bidang teknis, khususnya pada infrastruktur jaringan dan logika sistem. Kamu memiliki pemahaman yang baik mengenai konsep-konsep seperti Cloud Computing, konfigurasi perangkat jaringan (Cisco/Mikrotik), hingga troubleshooting perangkat keras. Kemampuan logikamu tergolong mumpuni, terlihat dari cara kamu menjawab pertanyaan teknis dan logika yang cukup akurat untuk jenjang kelas X.\n\nNamun, terdapat catatan penting mengenai aspek motivasi dan disiplin diri. Meskipun kamu memiliki kapasitas intelektual yang baik, jawabanmu pada bagian temperamen menunjukkan adanya kecenderungan untuk cepat merasa bosan atau kurang bersemangat (ingin tidur, merasa malas). Ada kesenjangan antara 'apa yang kamu bisa lakukan' dengan 'apa yang ingin kamu lakukan' secara konsisten. Jika tidak segera diatasi, potensi besar yang kamu miliki dalam bidang teknologi bisa terhambat oleh kurangnya ketekunan.\n\nKamu adalah tipe orang yang lebih menyukai praktik langsung dan melihat hasil nyata daripada teori yang membosankan. Untuk mencapai cita-cita kerjamu yang ingin bekerja secara remote dari rumah, kamu perlu membangun portofolio dan kedisiplinan yang kuat. Masa depanmu di bidang teknologi sangat terbuka lebar asalkan kamu bisa mengubah kebiasaan santaimu menjadi produktivitas yang terarah.",
            careerMatches: ["Cloud Engineer", "Network Administrator", "System Administrator"],
            strengths: ["Pemahaman logika jaringan yang baik", "Mampu menganalisis masalah teknis (hardware/software)",
                "Ketertarikan pada teknologi mutakhir", "Cepat memahami instruksi praktis"
            ],
            weaknesses: ["Disiplin diri yang masih rendah", "Mudah merasa jenuh dengan tugas rutin",
                "Kecenderungan untuk menunda pekerjaan"
            ],
            advice: ["Mulailah mendalami sertifikasi internasional seperti CCNA atau AWS Cloud Practitioner",
                "Latihlah manajemen waktu agar keinginan untuk beristirahat tidak mengganggu produktivitas belajar",
                "Gunakan minatmu pada desain sebagai nilai tambah dalam membangun antarmuka aplikasi atau dokumentasi teknis",
                "Fokus pada satu bidang spesialisasi agar kemampuanmu lebih terasah dan kompetitif"
            ],
        }
        console.log(analysis.personality)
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
                },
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