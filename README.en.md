[简体中文](README.md)　·　[日本語](README.ja.md)　·　[English](README.en.md)

![Skill Case · Windows](.github/cover.png)

Remember how that carousel moved but forgot its filename? Find it by the cover, check the category by color and try the interaction before copying the instructions

**[Download for Windows x64](https://github.com/Flapflops3/Skill-Case/releases/download/v1.0.1/Skill-Case-v1.0.1-Windows-x64.zip)**　 · 　[Release notes and checksums](https://github.com/Flapflops3/Skill-Case/releases/tag/v1.0.1)

[Installation guide](docs/INSTALL.en.md)　·　[User manual](#guide)　·　[Learn and merge](#learn)

<a name="guide" id="guide"></a>

# User manual

Start with **+** at the top right. Import an existing SKILL.md or choose **Learn from material** for a tutorial or note. Cards store reusable procedures and checks. Model weights stay unchanged

## 01　Find your first cartridge

Click the top-right gear and select **English** under **语言**

The interface and built-in labels support Chinese, Japanese and English. Japanese uses English examples, handbooks and skill files

![Seven skills and an open slot](docs/images/en-case.png)

Search by name, purpose or category. Star a card at its lower right, then use the star at the top to see only favorites. Click the card’s star again to remove it

| Browse by category | Favorites only |
|:---:|:---:|
| ![Browse by category](docs/images/en-search.png) | ![Favorites only](docs/images/en-favorites.png) |

## 02　Try the carousel

Open **SKL-001** and press Play. Drag until two cards are equally wide, pause and reverse direction. The gap between the cards should stay constant as they trade width

| Example and steps | Interactive handbook |
|:---:|:---:|
| ![Example and steps](docs/images/en-card.png) | ![Interactive handbook](docs/images/en-book.png) |

Use the book button for the guide or copy the instructions to your coding assistant. You can also drag a card into a compatible input. Check what arrived, add your task and send it

> Apply this interaction to my portfolio home page. Preserve image proportions and spacing, support reverse dragging and keyboard navigation, then check the narrow layout

## 03　Import a card from GitHub

Copy the Motion Review link below. Select **+**, paste the URL, choose **Check**, then review the content and category before importing. You can also select a local Markdown file or ZIP

```text
https://github.com/Flapflops3/Skill-Case/blob/main/examples/motion-review-en/SKILL.md
```

![Check a public GitHub URL](docs/images/en-import.png)

GitHub import reads public SKILL.md text only. It does not install dependencies or run scripts. Each batch supports up to 24 files, 256 KB per file and 4 MB total

Review external instructions in full. The app checks for certain risky instructions and scans text with Windows AMSI when available. A match blocks the batch. Checks can miss threats or flag safe text. Review the source and permissions before copying or dragging a new import

<a name="learn" id="learn"></a>

## 04　Create a card with an assistant

1. Open **+**, then **Learn from material**. Choose Codex, Claude Code or DeepSeek. State a goal such as removing duplicate orders in Excel
2. Paste a complete tutorial or enter a supported public HTTPS link and choose **Read page**. If you only see an index, a sign-in page or a summary, paste the complete steps
3. Remove private details before selecting **Generate draft**. The text and goal go to the selected service. Charges may apply. Limit the text to 12,000 characters
4. Check the steps, example and expected result, then choose **Add to case**. Return to the source to revise it. Approval records your review. Test in the target application and note the version, input, expected result and actual outcome

| Activity · One block per cartridge | Set a study goal |
|:---:|:---:|
| ![Activity · One block per cartridge](docs/images/en-activity.png) | ![Set a study goal](docs/images/en-learn.png) |

Page reading covers selected public sites including Xiaohongshu, Bilibili, GitHub and Microsoft Learn. It cannot use browser sessions or play a video. For private collections or original footage, use **Video & daily study** and send the prompt to an assistant with access

**Check video** compares a local file fingerprint against verified library records and files checked before approval. Video stays on the device. Renaming preserves a match, re-encoding may not. Text matching normalizes whitespace. Supported individual post links also use the work ID

**Merge two** accepts two methods up to 11,800 characters combined. Check their common goal, differences and conditions. Approve the result as a new card while retaining the originals

### Original footage and daily study

In Learn from material, open Video & daily study. Use Set up to check tools, then Learn once to specify the material and goal

> Review the carousel frame by frame. Measure width, gap and rebound on release. Recreate it with new assets, make a synchronized comparison GIF and flag the first mismatch. After verification, save the method and checks in SKILL.md with name and description

Review the prompt for private details and send it to Codex with material you have permission to use. Check the result, then import with **+**. For footage, send the prepared prompt to an assistant that can access the original. For daily study, confirm scheduling and access in Codex

### Learn from saved posts every day

Start with one video you can view in full. Remove account details, credentials and unrelated private information before sharing a collection link, tag page or local folder with Codex

1. **Study one item**　Ask Codex to review the entire clip and its audio. Record key frames, triggers and feedback. If the source is unavailable, save the reason and the point to resume
2. **Compare the result**　Recreate it with different material. Synchronize both versions side by side. Check the start, turning point and final frame. Correct the first deviation and check again. Save the comparison GIF, example and handbook
3. **Import and test**　After review, use **+** to import `SKILL.md`. Search by name, open the card and try its instructions in a new task. Keep the attachments separately. If a local tool already added the card, refresh and search first to avoid duplicates
4. **Resume daily**　In **Daily**, specify the source, priorities and schedule. Send the prompt to Codex. Check that the task is enabled in Codex, confirm its next run and verify file access

> Check for new saves daily and resume older items at the last timestamp or page. Deduplicate by work. Prioritize motion videos, then design and art. Skip lifestyle posts. Track indexed, blocked, verified and imported items separately. Report where to resume

## 05　What goes in each case

**Skill · 7**　Reusable procedures and checks. Blue marks motion and gold marks design. Cover art distinguishes skills in the same category

**Agent · 1**　Assign roles, define file boundaries and name a reviewer. The handoff card guides the process. Running it requires a compatible multi-agent host

| Agent handoff | Tool case |
|:---:|:---:|
| ![Agent handoff](docs/images/en-agent.png) | ![Tool case](docs/images/en-tool.png) |

**Tool · 1**　Open **TOL-001**, choose a video, set start and end times, then export every frame or sample at a fixed rate as PNG or JPG. Each export creates a folder. Stopping keeps frames already written. Only completed exports count

![Frame extraction](docs/images/en-extract.png)

## 06　Appearance and local data

When a localized label is missing, preview the original name in the local layout. Keep it or copy the GPT prompt, review the card names and send it to Codex yourself

Settings apply immediately. Show 6, 8, 15 or 28 cards per page. The three cases share an exterior color and have independent tray settings

![Case, slots and language](docs/images/en-settings.png)

Right-click to remove a card. Restore it or permanently delete it from Settings. Permanent deletion clears its favorite status, usage history and imported copy. Back up your work first

### Find your data

Paste `%LOCALAPPDATA%\Codex\learn-favorites` into File Explorer. Skill Case and the learning tools share this folder across projects. The app stores its data in `case`. Local packages live in `skills` and `skills-en`. The learning tools also use `library.sqlite3`, `methods`, `media` and `review`. Close the app and copy the entire folder to back it up

---

This repository distributes the app, guides and import examples. Application source code is not included. Previews use the built-in demos. Personal collections and original videos are excluded

[简体中文](README.md)　·　[日本語](README.ja.md)　·　[English](README.en.md)
