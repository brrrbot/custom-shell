import AstalApps from "gi://AstalApps?version=0.1";

class AppManager {
    private static instance: AstalApps.Apps | null = null;

    static getInstance(): AstalApps.Apps {
        if (!AppManager.instance) {
            AppManager.instance = new AstalApps.Apps();
        }

        return AppManager.instance;
    }

    static search(query: string, maxResults: number): AstalApps.Application[] {
        const apps = AppManager.getInstance();
        return apps.fuzzy_query(query).slice(0, maxResults);
    }
}

export default AppManager;