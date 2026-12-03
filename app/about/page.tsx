import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className="p-8 space-y-4">
      <h1 className="text-2xl font-bold">Giới thiệu</h1>
      <Image
        src="/me.png"
        alt="Ảnh chân dung"
        width={160}
        height={160}
        className="h-40 w-40 rounded-full object-cover"
      />
      <p>Mình là sinh viên Vật lý yêu thích web.</p>
    </main>
  );
}
