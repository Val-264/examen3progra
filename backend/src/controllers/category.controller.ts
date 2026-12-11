import type { Request, Response } from "express";
import { Category } from "../models";
import { CreateCategoryDTO } from "../dtos/category/createCategoryDto";

export class CategoryController {
    public async postCategories (req: Request, res: Response) {
        try {
            const dto = await CreateCategoryDTO.create(req.body);

            const category = await Category.create({
                name: dto.name,
                description: dto.description
            });

            res.status(201).json({message: "category created", category});
        } catch(error) {
            const err = error as Error;
            if (err.message === 'category already exists') {
                return res.status(409).json({message: 'category already exists'});
            }

            res.status(500).json({ message: "internal server error" });
        }
    }

    public async getCategories (req: Request, res:Response) {
        try {
        const limit = Number(req.query.limit ?? 10);
        const page = Number(req.query.page ?? 1);

        const offset = (page - 1) * limit;
        const categories = await Category.findAll({ limit, offset });
        const count = await Category.count();

        res.status(200).json({
            data: categories,
            page,
            limit,
            count
        });
    } catch (error) {
        res.status(500).json({ message: "internal server error" });
    }
    }
}