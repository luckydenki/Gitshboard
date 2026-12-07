import { Router } from "express";
import contributionController from "../controllers/contribution.controllers";
import { checkToken, checkUser } from "../middlewares/auth.middleware";

const contribute_router = Router();

/** 기여도 라우터의 동작 상태를 확인합니다. */
contribute_router.get("/health", (req, res) => {
    res.json({ message: "Contribute route is working!" });
});

/** 지정한 사용자의 날짜 범위별 커밋 활동을 조회합니다. */
contribute_router.get(
    "/:login/commitActivity",
    checkToken,
    checkUser,
    contributionController.getCommitActivity,
);

export default contribute_router;
