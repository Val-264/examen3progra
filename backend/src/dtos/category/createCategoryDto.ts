import { Category } from "../../models";

export class CreateCategoryDTO {
    private constructor (
        public readonly name: string,
        public readonly description: string,
    ){}

    public static async create(obj: unknown) {
        if(!obj){
            throw new Error('data cannot be empty');
        }

        if (typeof obj !=='object') {
            throw new Error('invalid data');
        }

        const {name, description} = obj as Record<string,unknown>

        if (!name || typeof name !=='string' || !name.trim()) {
            throw new Error('name is required');
        }

        const trimName = name.trim();
        if (trimName.length < 1 || trimName.length > 255) {
            throw new Error('name must have at least 1 character and no more than 255')
        }
        const existingcategoriesName = await Category.findOne({
            where: {name: trimName}
        });
        if (existingcategoriesName ) {
            throw new Error('category already exists')
        }

        if (!description || typeof description !=='string' || !description.trim()) {
            throw new Error('name is required');
        }

        return new CreateCategoryDTO(trimName, description.trim());
    }
}