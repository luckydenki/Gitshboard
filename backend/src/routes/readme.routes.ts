import { Router } from "express";
import readmeController from "../controllers/readme.controllers";
import CommonError from "../utils/common-error";
import ErrorSVG from "../render/ErrorSVG";

const readme_router = Router();

/** README SVG 라우터의 동작 상태를 확인합니다. */
readme_router.get("/health", (req, res) => {
    res.json({ message: "Readme route is working!" });
});

/** 사용자와 날짜 범위에 따른 커밋 활동을 README용 SVG로 반환합니다. */
readme_router.get("/commit-activity.svg", readmeController.commitActivity);

/** 사용자의 기술 스택 분포를 README용 SVG로 반환합니다. */
readme_router.get("/tech-distribution.svg", readmeController.techDistribution);

/** 사용자의 선호 커밋 시간대 분포를 README용 SVG로 반환합니다. */
readme_router.get("/preferred-commit-time.svg", readmeController.preferredCommitTime);

/** 사용자의 주간 커밋 활동을 README용 SVG로 반환합니다. */
readme_router.get("/weekly-commit-activity.svg", readmeController.weeklyCommitActivity);

// 공통 에러처리 훅
readme_router.use(readmeController.notFound);

export default readme_router;
