import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-white px-4 py-10">
      <section className="w-full rounded-[12px] border-[3px] border-black bg-[#FEF08A] p-4 text-center text-black shadow-[6px_6px_0_black] md:w-4/5 md:max-w-[480px] md:p-6 lg:w-[400px]">
        <Image
          src="/profile.webp"
          alt="파란 헤드폰을 쓴 컴퓨터 로봇"
          width={120}
          height={120}
          className="mx-auto mb-6 size-[120px] rounded-full border-[3px] border-black object-cover shadow-[4px_4px_0_black]"
        />
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          강민성
        </h1>
        <p className="mt-4 text-sm leading-relaxed break-keep sm:text-base">
          안녕하세요! 바이브 코딩을 배우며 반복되는 업무를 줄이는 도구를 만드는 강민성입니다. 요즘은 여러 AI가 역할을 나눠 협업하는 프로그램을 개발하고 있습니다.
        </p>
      </section>
    </main>
  );
}
