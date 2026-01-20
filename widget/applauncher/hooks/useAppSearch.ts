import { createState } from "gnim";
import { MAX_SEARCH_RESULTS } from "../config/constants";
import { AppSearchResult } from "../types";
import AppManager from "../utils/appManager";

export function useAppSearch(maxResults = MAX_SEARCH_RESULTS): AppSearchResult {
    const [list, setList] = createState(new Array());

    const search = (text: string): void => {
        if (text === "") {
            setList([]);
        } else {
            const results = AppManager.search(text, maxResults);
            setList(results);
        }
    };

    return { list, search };
}