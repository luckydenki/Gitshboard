import { useState } from "react";
import { FiArrowLeft, FiArrowRight, FiCheck, FiGlobe } from "react-icons/fi";
import { oauthReadScopes } from "~/data/authsettings";
import useAuthsettingsDraft from "~/hooks/useAuthsettingsDraft";
import AuthsettingsScopeList from "./AuthsettingsScopeList";
import AuthsettingsReviewAside from "./AuthsettingsReviewAside";

const steps = ["나의 정보", "협업과 개발", "관리와 검토"];
const stepDescriptions = [
    "프로필부터 시작할까요?",
    "함께하는 일도 연결하세요.",
    "마지막으로 범위를 확인하세요.",
];

export default function AuthsettingsGuideSection() {
    const [step, setStep] = useState(0);
    const draft = useAuthsettingsDraft();
    const scopes = oauthReadScopes.filter((permission) =>
        step === 0
            ? permission.category === "계정"
            : step === 1
              ? permission.category === "협업" || permission.category === "개발"
              : permission.category === "관리",
    );
    return (
        <section
            className="authsettings-guide"
            aria-label="단계별 가이드">
            <nav
                className="authsettings-steps"
                aria-label="권한 선택 단계">
                <ol className="flex flex-col gap-4 sm:flex-row sm:gap-8">
                    {steps.map((title, index) => (
                        <li key={title}>
                            <button
                                type="button"
                                className="authsettings-step"
                                aria-current={step === index ? "step" : undefined}
                                onClick={() => setStep(index)}>
                                <span>
                                    {index < step ? (
                                        <FiCheck aria-hidden="true" />
                                    ) : (
                                        `0${index + 1}`
                                    )}
                                </span>
                                {title}
                            </button>
                        </li>
                    ))}
                </ol>
            </nav>
            <div className="authsettings-guide-body">
                <div className="authsettings-guide-copy">
                    <p className="authsettings-eyebrow">STEP 0{step + 1} / 03</p>
                    <h2 className="text-3xl! leading-tight font-semibold tracking-tight sm:text-4xl!">
                        {stepDescriptions[step]}
                    </h2>
                    <p className="leading-7 text-gray-500">
                        {step === 0
                            ? "어떤 정보에 접근하는지 하나씩 살펴보세요. 모든 추가 권한은 선택 사항이에요."
                            : step === 1
                              ? "조직, 프로젝트, 개발 환경에 필요한 정보만 직접 선택하세요."
                              : "관리용 권한은 필요한 경우에만 선택하세요. 우측에서 전체 선택을 확인할 수 있어요."}
                    </p>
                    <div className="authsettings-public-note">
                        <FiGlobe
                            size={24}
                            aria-hidden="true"
                        />
                        <strong>공개 데이터는 그대로</strong>
                        <p className="text-sm leading-6 text-gray-500">
                            추가 권한 없이 공개 프로필·저장소·Gist를 읽을 수 있습니다.
                        </p>
                    </div>
                </div>
                <section className="authsettings-panel">
                    <h3 className="text-lg font-semibold">{steps[step]}에 대한 접근</h3>
                    <AuthsettingsScopeList
                        scopes={scopes}
                        selected={draft.selected}
                        onToggle={draft.OnChangeScopeHandler}
                    />
                    <div className="authsettings-guide-controls">
                        <button
                            type="button"
                            disabled={step === 0}
                            onClick={() => setStep(step - 1)}
                            className="authsettings-secondary">
                            <FiArrowLeft aria-hidden="true" /> 이전
                        </button>
                        {step < 2 ? (
                            <button
                                type="button"
                                onClick={() => setStep(step + 1)}
                                className="authsettings-primary">
                                다음 단계 <FiArrowRight aria-hidden="true" />
                            </button>
                        ) : (
                            <span className="text-sm text-gray-500">
                                요약에서 선택을 확인하세요.
                            </span>
                        )}
                    </div>
                    <p
                        className="sr-only"
                        role="status">
                        현재 {step + 1}단계: {steps[step]}
                    </p>
                </section>
                {step === 2 && <AuthsettingsReviewAside draft={draft} />}
            </div>
        </section>
    );
}
