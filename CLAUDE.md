# CLAUDE.md — Dự án THEHEGEO (site GEOagents)

File này quy định cách phối hợp 6 skill thiết kế web trong dự án. Khi mâu thuẫn với `Desktop/CLAUDE.md` (hướng dẫn chung cho mọi dự án), file này thắng. `PRODUCT.md`, `DESIGN.md` và `next-app/AGENTS.md` vẫn có ưu tiên cao hơn phần skill bên dưới.

## 0. Bối cảnh dự án

- **Sản phẩm:** landing tiếng Việt giới thiệu THEHEGEO GEOagents, kèm các trang Giải pháp, Ứng dụng, Về THEHEGEO, Tuyển dụng. Đọc `PRODUCT.md` và `DESIGN.md` trước mọi việc UI.
- **Cam kết thương hiệu đã chốt:** nhận diện đen/đỏ; 4 tầng tổ chức; các trụ kiểm soát; tên ứng dụng và chỉ số lấy từ tài liệu gốc; chuyển động điện ảnh lấy cảm hứng từ SpaceX. Không skill nào được tự đổi các điểm này.
- **Stack:** Next.js 16 trong `next-app/`, CSS thuần, xuất tĩnh lên GitHub Pages. Thư viện chuyển động đã cài: `motion`, `gsap`, `lenis`, `three`/`@react-three/*`, `animejs`. Không cài thêm thư viện khi chưa hỏi.
- **Next.js 16 có thay đổi lớn:** đọc hướng dẫn trong `next-app/node_modules/next/dist/docs/` trước khi viết code Next (theo `next-app/AGENTS.md`).
- **Nội dung:** nằm trong `next-app/src/content/` (JSON). Điểm nội dung chưa xác nhận ghi ở `next-app/src/content/NOTES.md`; xem `next-app/CONTENT-SPEC.md` trước khi sửa cấu trúc nội dung.
- **Lệnh:** `npm run dev`, `npm run build`, `npm run build:pages` (chạy ở thư mục gốc, tự chuyển sang `next-app`).

## 1. Quy trình UX/UI

Bài toán → Bối cảnh → Bằng chứng → Insight → Câu hỏi thiết kế → Phương án → Kiểm chứng → Quyết định tiếp theo.

- Gắn nhãn **bằng chứng / diễn giải / giả định / đề xuất**. Không tự tạo số liệu, trích dẫn, persona, khách hàng hay kết quả thử nghiệm.
- Chốt flow, cấu trúc thông tin và trạng thái (rỗng, lỗi, đang tải, thành công) trước, rồi mới chọn visual.
- Thứ tự ưu tiên khi mâu thuẫn: ràng buộc sản phẩm và bằng chứng đã xác nhận → yêu cầu người dùng/business → logic UX → token thương hiệu đã duyệt → gợi ý của skill.
- Kết thúc mỗi nhiệm vụ bằng: quyết định cần chốt, cách kiểm chứng, phần chưa xác nhận.

## 2. Sáu skill và vị trí cài

| Skill | Gọi bằng | File thật trên máy |
|---|---|---|
| taste | `design-taste-frontend` | `~/.agents/skills/design-taste-frontend/SKILL.md` (v2.5.1) |
| impeccable | `impeccable` | `~/.claude/skills/impeccable/SKILL.md` (v4.1.3) |
| unslop | `unslop:unslop` | `~/.claude/plugins/cache/heydamir/unslop/<hash>/skills/unslop/SKILL.md` |
| modern-web-guidance | `modern-web-guidance` | `~/.agents/skills/modern-web-guidance/SKILL.md` |
| motion | `motion` (+ MCP `motion`) | `~/.claude/skills/motion/SKILL.md` |
| humanizer | `humanizer` | `~/.agents/skills/humanizer/SKILL.md` (v4.0.0) |

Luôn đọc `SKILL.md` thật trước khi dùng; bảng dưới chỉ để phân vai. Chỉ mở reference cần cho việc đang làm, không đọc cả thư viện. Đường dẫn có thể đổi khi skill cập nhật: kiểm tra lại trước khi chạy script.

## 3. Vai trò từng skill

### impeccable: bài toán UX và tiêu chí chất lượng

- **Khi dùng:** đầu mọi việc UI có thay đổi flow, cấu trúc hoặc cần đánh giá.
- **Setup mỗi phiên:** chạy `node <thư mục skill>/scripts/context.mjs` một lần, cwd là dự án (thêm `--target <file>` khi sửa một file/route cụ thể). Script nạp `PRODUCT.md`, `DESIGN.md` và surface brief; làm theo chỉ dẫn của nó, không chạy lại.
- **Trước khi sửa UI:** nạp `reference/craft-floor.md` (mức sàn chất lượng và các lệnh cấm). Không nạp cho việc chỉ lập kế hoạch.
- **Lệnh hay dùng trong dự án:**
  - `shape`: lập flow/IA cho màn hoặc section mới trước khi code.
  - `critique`: review UX có chấm điểm. `audit`: kiểm a11y, hiệu năng, responsive.
  - `polish`: lượt hoàn thiện cuối. `harden`: lỗi, i18n, trường hợp biên. `layout`, `typeset`: spacing và chữ.
  - `clarify`: nhãn, hướng dẫn, thông báo lỗi. `adapt`: màn hình nhỏ. `optimize`: hiệu năng UI.
- **Mode:** trang marketing (Trang chủ, GEOagents, Giải pháp) là **Persuade**; trang Ứng dụng chi tiết và Tuyển dụng là **Read**; trình soạn CMS trong `(cms)` là **Operate**. Chọn mode theo bề mặt, không theo sản phẩm.
- **Giới hạn:** sửa nhỏ không bắt đầu lại bằng `shape`. Không tự sửa drift (`CONTEXT_STALE`) khi chưa được yêu cầu. Gọi không kèm lệnh thì hiện menu, không tự chạy.

### design-taste-frontend (taste): hướng visual cho màn mới hoặc redesign

- **Khi dùng:** dựng trang/section mới hoặc redesign toàn trang cần một hướng visual rõ.
- **Trong dự án này:** site đã có hướng đã chốt (đen/đỏ, điện ảnh kiểu SpaceX, `DESIGN.md`). Taste dùng làm **thước đo và checklist**, không tự bốc palette, font hay "deal" hướng mới, trừ khi người dùng yêu cầu redesign.
- **Phân loại trang:** GEOagents là `software` (AI, công cụ cho tổ chức). Áp đúng quy tắc tech: giao diện sản phẩm thật dạng HTML, một hiệu ứng chính mỗi trang, một hoặc hai khoảnh khắc, 60–80 chữ mỗi màn hình.
- **Áp dụng có chọn lọc:** các quy tắc nhà của taste (một section mỗi màn hình, mép trái phải bằng nhau, hover nâng 2px, không chú thích dưới ảnh, không tilt/carousel/tab tự chạy) là chuẩn cho landing. Với component đã có hành vi được duyệt (ví dụ `PartnerCarousel`, card nghiêng `TiltCard`), giữ nguyên và ghi rõ lý do không áp quy tắc.
- **Công cụ kiểm tra** (cần Node 22+ và Chrome/Edge): `scripts/copy-lint.mjs`, `scripts/consistency.mjs`, `scripts/shoot.mjs`, `scripts/gate.mjs`. Chỉ chạy gate khi dựng trang mới bằng quy trình taste; tối đa 3 vòng. FAIL không áp dụng thì miễn trong `.taste-skill/waivers.json` kèm lý do, không lách máy đo.
- **Lưu ý hook:** taste gắn Stop hook chạy `gate.mjs`. Hook chỉ có tác dụng khi có thư mục `.taste-skill/`. Không tạo thư mục này nếu không chạy quy trình taste.
- **Không làm:** không dựng lại logo giả, không bịa review, khách hàng hay số liệu, không ghi địa chỉ có số nhà hay số điện thoại dạng thật.

### unslop: chỉnh UI trông "AI" trong cấu trúc hiện có

- **Khi dùng:** người dùng nói "unslop", "trông AI", "bớt generic", hoặc màn có dấu hiệu: gradient tím, glow, chữ gradient, emoji làm nhãn, badge "New ✨", nhãn chữ hoa giãn rộng, phần tử nhấp nháy, spacing lệch.
- **Quy trình:** nhìn màn hình thật → audit theo `references/signs.md` → quyết định mức độ:
  - **Slop nặng:** chạy đủ 9 lượt.
  - **Slop nhẹ:** polish mode, chỉ sửa điều audit tìm ra, giữ palette, chữ, bố cục.
  - **Không slop:** nói thẳng, đề xuất tối đa 2–3 chỉnh nhỏ kèm giá trị cụ thể.
- **Bắt buộc dừng:** viết 5 dòng Direction (Product, Character, World, Moments, Signature), đưa cho người dùng cùng audit và **chờ trả lời** trước khi sửa, trừ khi họ đã nói cứ làm. Với dự án này, Direction phải dựng quanh brand đen/đỏ hiện có.
- **9 lượt theo thứ tự:** Spacing → Color → Icons → Copy → Type → Layout → Details → Visuals → Motion. Giá trị cụ thể ở `references/tokens.md`. Render kiểm tra tối đa 3 lần.
- **Không làm:** không đổi tên sản phẩm, không đổi tính năng, nội dung có nghĩa hay thứ tự section; không thay trang trí cũ bằng trang trí mới (glass, grain, neon, bento); không bịa tính năng, claim, số liệu.
- **Story video** chỉ làm khi người dùng yêu cầu. Video giữ credit `unslop by @heydamir` (CC-BY-4.0, Damir Sokolovsky).

### modern-web-guidance: tra cách triển khai web hiện hành

- **Khi dùng:** bắt buộc chạy **trước khi viết** HTML/CSS/JS phía client: dialog, popover, form, bảng, dark mode, anchor positioning, container query, view transition, scroll-driven animation, accessibility, ảnh, CWV (LCP, INP, CLS)...
- **Không dùng:** backend, route API, CI, Docker, tsconfig, test, đổi tên, chỉ sửa chữ.
- **Cách chạy (Windows dùng `npx.cmd`):**
  ```sh
  npx -y modern-web-guidance@latest search "<2–5 từ tiếng Anh>" --skill-version 2026_12_03-43a3eefc
  npx -y modern-web-guidance@latest retrieve "<id>[,<id>...]"
  ```
- **Quy tắc truy vấn:** mỗi lần một khả năng; tả theo `<động từ> + <đối tượng UI>`; bỏ tên framework và tên component dự án. Ví dụ: `"light dismiss dialog"`, `"responsive data table"`; không gộp `"responsive table dark mode"`. Không ra kết quả thì diễn đạt lại một lần, rồi mới `list --categories`.
- **Áp vào Next/React:** giữ tính năng hiện đại, chỉ điều chỉnh cách gọi: `useId()` cho id và `anchor-name`, gọi `showModal()` qua ref, chặn `window` khi SSR, `:root` và `@starting-style` để ngoài scope.
- **Hỗ trợ trình duyệt:** mặc định dùng tính năng Baseline Widely available; tính năng chưa đạt mức đó phải có fallback như guide nêu.
- **Kết thúc:** đối chiếu code với guide, nhắc một dòng "theo Modern Web Guidance" trong báo cáo. Không chạy `legacy-scan` trừ khi được yêu cầu hiện đại hoá toàn codebase.
- **Cần mạng:** xin quyền chạy `npx -y modern-web-guidance@latest *` trước lần đầu; mất mạng thì thử `--offline` và báo giới hạn.

### motion: chuyển động có mục đích

- **Khi dùng:** thêm/sửa animation, transition, xử lý giật/lag, tạo CSS spring `linear()`.
- **Nguồn:** `best-practices/` dùng được không cần mạng; tra tài liệu và ví dụ qua MCP `motion` (`search-motion-docs`).
- **Trong dự án:** import từ `motion/react`, không dùng `framer-motion`. Dự án còn GSAP, Lenis, three, animejs: dùng thư viện mà component đó đang dùng, không trộn hai thư viện cho cùng một chuyển động.
- **Motion+:** không import `motion-plus` (chưa cài), không cài khi chưa được đồng ý. Audit MotionScore cần Motion+; không có thì báo và dùng kiểm tra thủ công.
- **Trước khi viết:** chốt trạng thái, trình tự, focus và hành vi `prefers-reduced-motion`.
- **Không làm:** không thêm chuyển động chỉ để trang trí hay cho đủ chỉ tiêu.

### humanizer: biên tập câu chữ

- **Khi dùng:** viết hoặc sửa copy, microcopy, báo cáo có dấu hiệu văn AI: tương phản "không phải X mà là Y", câu chốt một dòng, mở đầu dàn dựng, bộ ba ép, gạch ngang khắp nơi, phóng đại, giọng bán hàng, in đậm trang trí.
- **Chế độ:**
  - Sửa file nội dung (JSON trong `src/content`, file `.md`): **file mode**. Đọc toàn bộ file trước, chỉ sửa văn xuôi; giữ nguyên key, code, đường dẫn, link, dữ liệu.
  - Dùng trong việc khác (PR, commit, tài liệu): **embedded mode**, chỉ trả văn bản cuối.
- **Giữ nguyên:** sự thật, tên, số liệu, ngày, thuật ngữ nghiệp vụ, tên chỉ tiêu, nội dung pháp lý, trích dẫn nguyên văn và mức độ chắc chắn. Văn bản tham chiếu/kỹ thuật giữ giọng trung tính.
- **Phối hợp:** `impeccable clarify` quyết định nhãn hay thông báo cần nói gì; `humanizer` quyết định nói thế nào.

## 4. Tuyến xử lý theo loại yêu cầu

| Yêu cầu | Trình tự |
|---|---|
| Section/trang mới | `impeccable` context + `shape` → `modern-web-guidance` cho từng pattern → visual theo `DESIGN.md`, taste làm checklist → `humanizer` cho copy → `motion` nếu có mục đích → `impeccable audit` |
| Redesign toàn trang | Ghi hiện trạng và phần phải giữ → `impeccable` giải quyết UX bị ảnh hưởng → taste chủ trì hướng mới (chỉ khi người dùng yêu cầu đổi hướng) → triển khai → kiểm chứng. `unslop` chỉ bổ sung checklist |
| "Trông AI", "unslop", "bớt generic" | `unslop` chủ trì (audit → Direction → chờ duyệt → 9 lượt) → `humanizer` cho copy; taste chỉ đối chiếu bố cục, không bốc hướng khác |
| Lệch spacing, font, màu, bo góc | Chụp và đo vùng lỗi → tra `modern-web-guidance` phần liên quan → sửa theo token hiện có → kiểm tra lại. Chỉ đọc `impeccable polish`/`layout`/`typeset` phần liên quan; không chạy `shape` |
| Dựng theo ảnh hoặc URL tham chiếu | Tham chiếu là hướng visual → đo → tra guide → dựng → so trước/sau cùng viewport. Không để skill nào thay hướng tham chiếu |
| Chỉ sửa nội dung | `humanizer` (file mode); thêm `impeccable clarify` nếu là nhãn, hướng dẫn, lỗi. Kiểm tra xuống dòng nếu chữ hiển thị trên UI |
| Thêm/sửa animation | Chốt trạng thái và trình tự → `modern-web-guidance` (view transition, scroll-driven...) → `motion` → kiểm tra focus và reduced motion |
| Chỉ review/audit | `impeccable critique` hoặc `audit` + checklist taste/unslop theo vấn đề. Trả phát hiện và đề xuất, **không tự sửa code** |

## 5. Xử lý chồng chéo và xung đột

- **Một skill chủ trì visual:** taste cho màn mới/redesign, `unslop` cho chỉnh sửa. Skill kia chỉ góp nhận xét, không đưa phương án cạnh tranh, không chạy lại toàn bộ quy trình.
- **Một hướng visual, một bộ token mỗi nhiệm vụ.** Không trộn palette hay font do nhiều skill gợi ý. Token của dự án nằm trong `DESIGN.md` và CSS hiện có.
- **Landing khác công cụ:** không áp chỉ tiêu ảnh, khoảng trắng, số animation của landing lên trình soạn CMS. Bảng số liệu được giữ viền và `tabular-nums`; mã định danh được dùng monospace.
- **Quy tắc khác nhau giữa taste và unslop** (monospace, viền mảnh, radius, độ đậm chữ, motion): chọn theo loại màn, token đã duyệt và skill chủ trì; không đổi qua lại để chiều cả hai.
- **Màu mang nghĩa được giữ:** màu trạng thái và màu phân biệt chuỗi dữ liệu không bị xoá hay ép thành một màu vì checklist chống slop.
- **Dữ liệu:** gợi ý token, dữ liệu mẫu hay ảnh hero từ skill không cho phép tự tạo số liệu, claim, tính năng. Dữ liệu giả lập chỉ dùng trong prototype và ghi rõ là minh hoạ. Số liệu trên site lấy từ tài liệu gốc; điểm chưa xác nhận ghi vào `NOTES.md`.
- **Không sửa nội dung skill** hay file design system ngoài yêu cầu.

## 6. Kiểm chứng và giới hạn vòng sửa

- Khi sửa UI hiện có, chụp hiện trạng **trước** khi chỉnh. Dùng chung ảnh chụp, phép đo và danh sách lỗi cho mọi skill.
- Sau khi hoàn tất: kiểm tra desktop và mobile trong **một đợt**, gom lỗi, sửa một lượt, xác nhận thêm **tối đa một đợt**. Đây là giới hạn chung cho cả nhiệm vụ, không phải riêng từng skill. Lỗi chức năng hoặc accessibility còn lại phải sửa và báo rõ; không mở vòng mới chỉ để đổi gu.
- Có build step thì kiểm tra bản build cuối (`npm run build:pages` cho bản xuất tĩnh).
- Không sửa để chiều một FAIL không áp dụng. Ghi rõ quy tắc, lý do và phép kiểm tra thay thế; không ẩn nội dung hay hạ chuẩn để qua máy đo.
- Thiếu trình duyệt, dependency, mạng hoặc công cụ trả phí (Motion+): dùng cách kiểm tra sẵn có và nêu giới hạn. Không tuyên bố đã kiểm thử hay đạt điểm khi chưa chạy.

## 7. Mức tối thiểu trước khi bàn giao UI

- Responsive tới 375px, không cuộn ngang toàn trang. Bảng rộng cuộn trong vùng riêng và có dấu hiệu nhận biết.
- Focus bàn phím nhìn thấy được; thứ tự Tab hợp lý; control có tên truy cập; dialog/menu quản lý focus.
- Tương phản chữ tối thiểu 4.5:1; không chỉ dùng màu để truyền trạng thái.
- Tôn trọng `prefers-reduced-motion`; nội dung và thao tác vẫn hoạt động khi tắt hiệu ứng.
- Chữ tiếng Việt có dấu không bị cắt (kiểm tra `line-height`, `overflow`, nhãn dài, số lớn, phóng to chữ 200%).
- Kiểm tra trạng thái rỗng, lỗi, đang tải, thành công khi có liên quan, cùng thao tác chính trong phạm vi đã sửa.
- Báo cáo bàn giao gồm: thay đổi gì, kiểm chứng bằng cách nào, giới hạn còn lại, quyết định cần chốt. Phần UX chưa thử với người dùng phải kèm một nhiệm vụ thử cụ thể.
