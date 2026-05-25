import sys
from playwright.sync_api import sync_playwright

def verify():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            record_video_dir=".",
            record_video_size={"width": 1280, "height": 720}
        )
        page = context.new_page()

        # Load the local HTML file
        page.goto(f"file://{sys.path[0]}/plugin/ui/viewer.html")

        # Wait for something to ensure it's loaded properly
        page.wait_for_timeout(2000)

        # Capture a screenshot
        page.screenshot(path="frontend_screenshot.png")

        # Close to save the video
        context.close()
        browser.close()

if __name__ == "__main__":
    verify()
