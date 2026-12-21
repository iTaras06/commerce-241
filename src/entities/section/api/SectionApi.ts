import type ISection from "../model/ISection";
import sections from "./ApiMock";

export default class SectionApi {
    static #cache:Record<string,ISection> = {};

    static getBySlug(slug: string, page:number=1, pageSize:number=3): Promise<ISection> {
        return new Promise((resolve, reject) => {
            const cachKey = `${slug}/${page}?page_size=${pageSize}`;
            if(SectionApi.#cache[cachKey]) {
                resolve(SectionApi.#cache[cachKey]);
            }
            else {
                let section = sections.find(s => s.slug == slug);
                setTimeout(
                    section
                    ? () => {
                        // SectionApi.#cache[slug] = section; 
                        let startIndex = pageSize * (page - 1);
                        let endIndex = pageSize * page;
                        const res = {
                        
                            ...section,
                            products: section.products.slice(startIndex, endIndex),
                            pagination: {
                                page,
                                pageSize,
                                totalItems: section.products.length,
                                totalPages: Math.ceil( section.products.length / pageSize ),
                            }

                        };
                        SectionApi.#cache[cachKey] = res;
                        resolve(res);
                    } 
                    : () => reject("slug not found: " + slug),
                600);
            }
        });
    }
}
