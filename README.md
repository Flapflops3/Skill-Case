# Skill Case

[English](README.md)   ·   [简体中文](README.zh.md)   ·   [日本語](README.ja.md)

**Find the effect you remember, even when you forget its name**

Skill Case turns Skills, Agents and Tools into illustrated cartridges on your Windows desktop. Pick a color, recognize the artwork and open the card to see what it does

**[Download v1.0.26 for Windows x64](https://github.com/Flapflops3/Skill-Case/releases/download/v1.0.26/Skill-Case-v1.0.26-Windows-x64.zip)**   ·   **[Try in your browser](https://flapflops3.github.io/Skill-Case/?lang=en)**   ·   [Installation and updates](docs/INSTALL.md)

[![Skill Case · Windows · 1.0.26](docs/media/en-case.png)](https://flapflops3.github.io/Skill-Case/?lang=en)

## Try your first cartridge

1. Open the desktop shortcut **技能卡带盒** and pick **SKL-001 · Carousel Width Handoff** in the top left
2. Press the red **Run example** button. Drag the posters left and stop halfway. Poster 04 gives up exactly the width that poster 05 gains, keeping the gap between them steady
3. Open the **book** to study how the effect works. Use **Copy prompt** to take the instructions to your coding agent

![Opening SKL-001, scrubbing the carousel in both directions and opening the handbook](docs/media/en-play.gif)

Open the gear to switch languages. Each of the eight starter cards includes a localized interactive example, a 16-page handbook and a printable PDF

![Paperfold · SKL-001](docs/media/en-book.png)

### Use it in a real project

Drag the cartridge from the case into a Codex chat that accepts files. Check that the Markdown attachment appeared, add your request and send it

> Apply this interaction to the product gallery in my project. Keep gaps at 4 px, crop images without stretching them and test dragging in reverse on a narrow screen

If the composer rejects files, paste **Copy prompt** instead. Hold **Ctrl** while dragging for text or **Shift** for the original file or package. Review the contents before sharing. A drag alone never increments **USE**. Completed work needs a usage report from a compatible integration

![SKL-001 controls and instructions](docs/media/en-card.png)

## Find it again

- Click the **star under a cartridge** to save it. Click the **toolbar star** to filter the case. Click again to see everything
- Search by title or choose a category. Blue marks motion and gold marks design in the starter library. Open the lower-left counter for activity and saved items
- Use the three upper-left buttons to switch cases. **Skill** stores reusable methods, **Agent** shows configured assistants and **Tool** runs utilities. An empty Agent case is normal on a fresh setup
- Open **Tool** and pick **TOL-001** to extract frames from a local video. You will need FFmpeg and ffprobe

![Browsing the library, search, import, learning and tools](docs/media/en-tour.gif)

## Add a Skill from GitHub

Try this small [motion review checklist](https://github.com/Flapflops3/Skill-Case/tree/main/examples/motion-review-en). Copy the folder URL below

```text
https://github.com/Flapflops3/Skill-Case/tree/main/examples/motion-review-en
```

1. Click **+**, paste the URL and select **Check**
2. Read the instructions, inspect the files and check the category. Choose **Add to case** and search for `motion-review-en`
3. For local material, choose **Folder** or a ZIP to keep assets, scripts and references together. Selecting a single Markdown file brings in just that file

![Review and add with a public folder URL](docs/media/en-import.png)

Right-click a supported card and choose **Merge** to select a second version and review the draft. Back up anything you need before confirming permanent deletion

## Turn a reference into a reusable Skill

The eight starter Skills work offline. Learning uses your signed-in Codex CLI and its quota. Check the [extra requirements](docs/INSTALL.md) before submitting a video or scheduling a collection

### Learn now

Click the **graduation cap** and select **Learn now**. Enter your own file path, a public link or a topic. Replace the sample path in the picture. Write what should be reproduced and how to check it, tick **Manual** for a handbook and click **Start learning**

![Learn now with a local video and a comparison request](docs/media/en-learn.png)

Open **Learn** again to read **Reply** and inspect pending cards in **Review**. Compare the original and the result at the start, middle and end. Confirm only when the result meets your goal. The configured automatic video workflow can add a card after its checks pass. Failed checks retain progress for review

### Keep a collection up to date

For a configured Xiaohongshu reader, open your own profile’s **Favorites** tab and copy the note collection URL. Select **Schedule learning**, paste it, keep **Manual** checked, choose a frequency and local time, then click **Submit plan**

> Prioritize motion and design. Skip lifestyle posts. Check new items first, then continue unfinished ones. Compare the result with the original before adding a card

![Scheduling a collection](docs/media/en-plan.png)

Verify the next run in Windows Task Scheduler under `SkillCase-XhsDaily`. Use the pause option in the frequency menu to stop future runs. Other sources depend on what your agent confirms in its reply. A submitted request alone does not guarantee a schedule

**Yellow** means processing, **green** means normal operation and **red** means a runtime error. Check the reply for login requests and items awaiting review, even when the light is green

## Before sharing material

Local MD and TXT inputs can be sent in full to Codex. Remove credentials and private information first. Imported material retains its original language. This public repository distributes the closed-source Windows app, guides and sample Skills

[Release and checksum](https://github.com/Flapflops3/Skill-Case/releases/tag/v1.0.26) · [Report a problem](https://github.com/Flapflops3/Skill-Case/issues)
