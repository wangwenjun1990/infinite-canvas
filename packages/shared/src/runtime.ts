export type StorageMode = "browser" | "server";

export type RuntimeConfig = {
    /**
     * Google Analytics 4 的衡量 ID。
     */
    ANALYTICS_GA4_ID?: string;
    /**
     * 百度统计站点 ID。
     */
    ANALYTICS_BAIDU_ID?: string;
    /** Queqiao platform base URL used by the web channel preset. */
    QUEQIAO_BASE_URL?: string;
};
