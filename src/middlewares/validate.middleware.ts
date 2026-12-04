import { Request, Response, NextFunction } from "express";
import { z } from "zod";

export const validate = (schema: z.ZodType) => {
  return (req: Request, res: Response, next: NextFunction) => {
    // console.log("Validation middleware executed");
    //console.log("params:", req.params);
    const result = schema.safeParse({
      ...req.body,
      ...req.params,
      ...req.query,
    });
    //console.log("validation result:", result.success);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    next();
  };
};
