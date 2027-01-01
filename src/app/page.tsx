"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./page.module.css";

const sections = ["소개", "링크", "기술", "프로젝트"] as const;
const github = "https://github.com/Ddyedet";

export default function Home() {
  const [active, setActive] = useState<(typeof sections)[number]>("소개");
  const [share, setShare] = useState<"idle" | "copied" | "manual">("idle");
  const dialog = useRef<HTMLDialogElement>(null);

  async function copyProfile() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShare("copied");
    } catch {
      setShare("manual");
    }
  }

  return (
    <main className={styles.page}>
      <section className={`${styles.panel} w-full md:w-4/5 md:max-w-[480px] lg:w-[400px]`}>
        <div className={styles.display}>
          <Image
            src="/profile.webp"
            alt="파란 헤드폰을 쓴 컴퓨터 로봇"
            width={120}
            height={120}
            className={styles.avatar}
          />
          <h1>강민성</h1>
        </div>
        <div className={styles.menu} role="group" aria-label="프로필 메뉴">
          {sections.map((label) => (
            <button
              key={label}
              type="button"
              aria-pressed={active === label}
              aria-controls="profile-info"
              onClick={() => {
                setActive(label);
                setShare("idle");
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <div id="profile-info" className={styles.bio} aria-live="polite">
          {active === "소개" && (
            <p>안녕하세요! 바이브 코딩을 배우며 반복되는 업무를 줄이는 도구를 만드는 강민성입니다. 요즘은 여러 AI가 역할을 나눠 협업하는 프로그램을 개발하고 있습니다.</p>
          )}
          {active === "링크" && (
            <a href={github} target="_blank" rel="noopener noreferrer">GitHub · Ddyedet ↗</a>
          )}
          {active === "기술" && (
            <div>
              <strong>마이링크에 사용한 기술</strong>
              <p>Next.js · React · TypeScript</p>
              <p>Tailwind CSS · CSS Modules</p>
            </div>
          )}
          {active === "프로젝트" && (
            <div>
              <a href={`${github}/mylink`} target="_blank" rel="noopener noreferrer">마이링크 저장소 ↗</a>
              <p>나를 소개하고 링크를 모아 두는 프로필 페이지입니다.</p>
            </div>
          )}
        </div>
        <div className={styles.actions}>
          <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
            메시지 보내기
          </button>
          <button type="button" onClick={copyProfile}>공유하기</button>
        </div>
        <div role="status" className={styles.status}>
          {share === "copied" && "프로필 주소를 복사했습니다."}
          {share === "manual" && (
            <label>
              아래 주소를 직접 복사해 주세요.
              <input readOnly value={window.location.href} onFocus={(event) => event.target.select()} />
            </label>
          )}
        </div>
        <dialog ref={dialog} className={styles.dialog} aria-labelledby="message-title">
          <h2 id="message-title">강민성에게 메시지 쓰기</h2>
          <p id="message-help">실습용 작성창입니다. 메시지는 전송되지 않습니다.</p>
          <textarea aria-label="메시지 내용" aria-describedby="message-help" placeholder="메시지를 입력하세요" rows={5} />
          <button type="button" onClick={() => dialog.current?.close()}>닫기</button>
        </dialog>
      </section>
    </main>
  );
}
