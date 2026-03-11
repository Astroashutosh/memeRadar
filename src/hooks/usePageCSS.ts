import { useEffect } from "react";

function usePageCSS(cssPath: string) {
    useEffect(() => {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = cssPath;

        document.head.appendChild(link);

        return () => {
            document.head.removeChild(link);
        };
    }, [cssPath]);
}

export default usePageCSS;