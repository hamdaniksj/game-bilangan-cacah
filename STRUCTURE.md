# Struktur Permainan — Petualangan Bilangan Cacah

## Prinsip Arsitektur

React mengelola bingkai aplikasi, status soal, dan HUD. Babylon mengelola panggung pohon: material latar, posisi maskot, checkpoint, pencahayaan, dan interpolasi gerak maskot. Aturan level dan evaluasi jawaban tidak ditempelkan pada mesh; aturan tersebut berada pada pengelola permainan React agar dapat diuji dan dipelihara secara terpisah.

## Modul

| Lokasi | Tanggung jawab |
|---|---|
| `client/src/components/GameCanvas.tsx` | Memulai dan membersihkan engine Babylon satu kali, memasang canvas, dan menerima perubahan level dari game. |
| `client/src/game/scene.ts` | Membuat scene pohon, background bertekstur, marker dahan, maskot, kamera ortografis, serta fungsi `setClimbLevel`. |
| `client/src/game/questions.ts` | Mendefinisikan tipe soal dan bank soal bilangan cacah. |
| `client/src/pages/Home.tsx` | Memegang state sesi, memilih soal, mengevaluasi jawaban, membangun HUD, serta meneruskan level aktif ke `GameCanvas`. |
| `client/src/index.css` | Token warna, tipografi, responsivitas, dan animasi UI desain Kanopi Eksplorer. |

## Aliran Permainan

`Mulai bermain` → soal aktif → pemain memilih salah satu dari empat pilihan → status `feedback` → level berubah → GameCanvas menginterpolasi posisi maskot → soal berikutnya atau layar puncak → `Petualangan baru`.

## Model Data

```ts
type QuestionKind = "Penjumlahan" | "Pengurangan" | "Perkalian" | "Pembagian" | "Soal cerita";

type Question = {
  id: string;
  kind: QuestionKind;
  prompt: string;
  options: number[];
  answer: number;
  explanation: string;
};

type GamePhase = "intro" | "ready" | "feedback" | "complete";
```

## Petunjuk Aset

Latar pohon ditempel pada bidang lebar di belakang checkpoint. Maskot memakai tekstur PNG transparan pada bidang tegak dan posisi sumbu-Y mengikuti lima titik dahan. Kartu jurnal hanya menjadi aksen DOM, sehingga tidak menghalangi canvas atau input jawaban.
