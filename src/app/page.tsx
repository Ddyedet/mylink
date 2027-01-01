import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-[#F2F4F6] px-4 py-10 font-[Pretendard,system-ui,sans-serif]">
      <section className="w-full rounded-3xl bg-white px-4 py-8 text-center tracking-[-0.02em] md:w-4/5 md:max-w-[480px] md:px-6 lg:w-[400px]">
        <Image
          src="/profile.webp"
          alt="파란 헤드폰을 쓴 컴퓨터 로봇"
          width={120}
          height={120}
          className="mx-auto mb-5 size-[120px] rounded-full object-cover ring-4 ring-[#E8F3FF]"
        />
        <h1 className="text-[26px] leading-[1.4] font-bold text-[#191F28]">
          강민성
        </h1>
        <p className="mt-3 text-[15px] leading-[1.5] text-pretty break-keep text-[#4E5968]">
          안녕하세요! 바이브 코딩을 배우며 반복되는 업무를 줄이는 도구를 만드는 강민성입니다. 요즘은 여러 AI가 역할을 나눠 협업하는 프로그램을 개발하고 있습니다.
        </p>
      </section>
    </main>
  );
}
