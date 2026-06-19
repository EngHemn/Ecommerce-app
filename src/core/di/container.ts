import type {
    IProductRepository,
    ICategoryRepository,
    IArticleRepository,
    IOrderRepository,
    IFavoriteRepository,
    IHomeFeedRepository,
    ISupportRepository,
} from "../../domain/repositories";
import type { SecurityModule } from "../security/SecurityModule";
import { productRepository } from "../../data/repositories/productRepository";
import { categoryRepository } from "../../data/repositories/categoryRepository";
import { articleRepository } from "../../data/repositories/articleRepository";
import { orderRepository } from "../../data/repositories/orderRepository";
import { favoriteRepository } from "../../data/repositories/favoriteRepository";
import { homeFeedRepository } from "../../data/repositories/homeFeedRepository";
import { supportRepository } from "../../data/repositories/supportRepository";
import { securityModule } from "../security/SecurityModule";
import { backendClient } from "../../data/api/client";
import type { AxiosInstance } from "axios";

export interface AppContainer {
    readonly productRepository: IProductRepository;
    readonly categoryRepository: ICategoryRepository;
    readonly articleRepository: IArticleRepository;
    readonly orderRepository: IOrderRepository;
    readonly favoriteRepository: IFavoriteRepository;
    readonly homeFeedRepository: IHomeFeedRepository;
    readonly supportRepository: ISupportRepository;
    readonly securityModule: SecurityModule;
    readonly backendClient: AxiosInstance | null;
}

function buildContainer(): AppContainer {
    return {
        productRepository,
        categoryRepository,
        articleRepository,
        orderRepository,
        favoriteRepository,
        homeFeedRepository,
        supportRepository,
        securityModule,
        backendClient,
    };
}

let _instance: AppContainer | null = null;

export function getContainer(): AppContainer {
    if (!_instance)
        _instance = buildContainer();
    return _instance;
}

export function setContainer(container: AppContainer): void {
    _instance = container;
}

export function resetContainer(): void {
    _instance = null;
}
