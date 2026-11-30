
document.addEventListener("DOMContentLoaded", async () => {

    const components = [
        {
            id: "site-sidebar",
            url: "./Component/sidebar.html"
        },
        {
            id: "site-topbar",
            url: "./Component/topbar.html"
        }
    ];

    try {
        await Promise.all(
            components.map(async ({ id, url }) => {
                const element = document.getElementById(id);

                if (!element) {
                    throw new Error(`Container #${id} not found`);
                }

                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error(`${url}: HTTP ${response.status}`);
                }

                element.innerHTML = await response.text();
            })
        );

        console.log("Sidebar and Topbar loaded!");

        document.dispatchEvent(
            new CustomEvent("site-components-ready")
        );

    } catch (error) {
        console.error("Component loading failed:", error);
    }

});
