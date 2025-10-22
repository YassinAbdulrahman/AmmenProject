import { Router } from "express";

const router = Router();

router.get("/login", (req,res)=>{
    return res.status(200).json({message:"Hello From Auth Router !"})
})
export default router;