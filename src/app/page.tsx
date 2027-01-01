import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-gradient-to-br from-sky-100 via-indigo-50 to-violet-100 px-5 py-10">
      <section className="w-full max-w-md rounded-3xl bg-white px-6 py-9 text-center shadow-xl shadow-indigo-200/50 sm:px-10 sm:py-12">
        <Image
          src="/profile.webp"
          alt="파란 헤드폰을 쓴 컴퓨터 로봇"
          width={112}
          height={112}
          className="mx-auto mb-6 size-24 rounded-full object-cover ring-4 ring-indigo-100 sm:size-28"
        />
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          강민성
        </h1>
        <p className="mt-4 text-sm leading-relaxed break-keep text-slate-600 sm:text-base">
          안녕하세요! 바이브 코딩을 배우며 반복되는 업무를 줄이는 도구를 만드는 강민성입니다. 요즘은 여러 AI가 역할을 나눠 협업하는 프로그램을 개발하고 있습니다.
        </p>
      </section>
    </main>
  );
}
