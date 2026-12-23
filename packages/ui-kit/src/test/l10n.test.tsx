import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Calendar } from "../components/ui/calendar";
import { Combobox } from "../components/ui/combobox";
import { DataTable } from "../components/ui/data-table";
import { DatePicker } from "../components/ui/date-picker";
import { DateTimePicker } from "../components/ui/date-time-picker";
import { Dialog } from "../components/ui/dialog";
import { ColorPicker } from "../components/ui/color-picker";
import { FileUpload } from "../components/ui/file-upload";
import { FormField } from "../components/ui/form";
import { MobileNav } from "../components/ui/mobile-nav";
import { NumberField } from "../components/ui/number-field";
import { OTPField } from "../components/ui/otp-field";
import { Pagination } from "../components/ui/pagination";
import { Sidebar } from "../components/ui/sidebar";
import { StatCard } from "../components/ui/stat-card";
import { TimeField } from "../components/ui/time-field";
import { Toaster } from "../components/ui/toast";
import { Tiptap } from "../components/ui/tiptap";
import { TimeDial } from "../components/ui/_shared/time-dial";

const JANUARY_2026 = new Date(2026, 0, 1);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("localized component labels", () => {
  it("lets Calendar localize navigation and grid labels", () => {
    render(
      <Calendar
        locale="vi-VN"
        defaultMonth={JANUARY_2026}
        labels={{
          previousMonth: "Tháng trước",
          nextMonth: "Tháng sau",
          calendar: "Lịch",
        }}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Tháng trước" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Tháng sau" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("grid", { name: "Lịch" })).toBeInTheDocument();
  });

  it("lets DatePicker localize actions, required text, popup and calendar", async () => {
    const user = userEvent.setup();
    render(
      <DatePicker
        aria-label="Ngày"
        locale="en-US"
        required
        showToday
        clearable
        defaultMonth={JANUARY_2026}
        labels={{
          today: "Hôm nay",
          clear: "Xóa",
          required: "Bắt buộc",
          chooseDate: "Chọn ngày",
          calendar: {
            previousMonth: "Tháng trước",
            nextMonth: "Tháng sau",
            calendar: "Lịch",
          },
        }}
      />,
    );

    expect(screen.getByText("Bắt buộc")).toHaveClass("sr-only");
    await user.click(screen.getByRole("button", { name: "Ngày" }));

    expect(
      await screen.findByRole("dialog", { name: "Chọn ngày" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Tháng trước" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Tháng sau" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Hôm nay" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Xóa" })).toBeInTheDocument();
  });

  it("lets DateTimePicker localize TIME field, dial and popup labels", async () => {
    const user = userEvent.setup();
    render(
      <DateTimePicker
        aria-label="Thời gian"
        locale="en-US"
        required
        showNow
        clearable
        timePicker="dial"
        defaultMonth={JANUARY_2026}
        labels={{
          now: "Bây giờ",
          clear: "Xóa",
          required: "Bắt buộc",
          chooseDateTime: "Chọn thời gian",
          timeToEdit: "Chọn mốc thời gian",
          time: "Giờ",
          startTime: "Bắt đầu",
          endTime: "Kết thúc",
          timeDial: "Đồng hồ",
          calendar: {
            previousMonth: "Tháng trước",
            nextMonth: "Tháng sau",
            calendar: "Lịch",
          },
          timeField: {
            hour: "Giờ",
            minute: "Phút",
            amPm: "SA/CH",
            empty: "Trống",
            clear: "Xóa giờ",
            required: "Bắt buộc",
            group: "Thời gian",
          },
          dial: {
            label: "Đồng hồ",
            editHour: "Sửa giờ",
            editMinute: "Sửa phút",
            amPm: "SA/CH",
            hourMode: "chế độ giờ",
            minuteMode: "chế độ phút",
            keyboardHint: "Dùng phím mũi tên.",
          },
        }}
      />,
    );

    expect(screen.getByText("Bắt buộc")).toHaveClass("sr-only");
    await user.click(screen.getByRole("button", { name: "Thời gian" }));

    expect(
      await screen.findByRole("dialog", { name: "Chọn thời gian" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Tháng trước" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("group", { name: /Đồng hồ, chế độ giờ/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sửa giờ" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Sửa phút" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("spinbutton", { name: "Giờ" })).toBeInTheDocument();
    expect(
      screen.getByRole("spinbutton", { name: "Phút" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Bây giờ" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Xóa" })).toBeInTheDocument();
  });

  it("lets TimeField localize segments, required text and clear action", async () => {
    const user = userEvent.setup();
    render(
      <TimeField
        label="Giờ mở cửa"
        locale="en-US"
        hourCycle={12}
        required
        clearable
        defaultValue="09:30"
        labels={{
          group: "Thời gian",
          hour: "Giờ",
          minute: "Phút",
          amPm: "SA/CH",
          empty: "Trống",
          clear: "Xóa giờ",
          required: "Bắt buộc",
        }}
      />,
    );

    expect(screen.getByText("Bắt buộc")).toHaveClass("sr-only");
    expect(screen.getByRole("spinbutton", { name: "Giờ" })).toHaveValue("09");
    expect(screen.getByRole("spinbutton", { name: "Phút" })).toHaveValue("30");
    expect(screen.getByRole("spinbutton", { name: "SA/CH" })).toHaveValue(
      "AM",
    );
    await user.click(screen.getByRole("button", { name: "Xóa giờ" }));
    expect(screen.getByRole("spinbutton", { name: "Giờ" })).toHaveValue("--");
  });

  it("lets TimeDial localize controls and uses locale digits", () => {
    render(
      <TimeDial
        value="09:30"
        onValueChange={() => {}}
        hourCycle={24}
        locale="ar-EG"
        labels={{
          label: "قرص",
          editHour: "ساعة",
          editMinute: "دقيقة",
          amPm: "ص/م",
          hourMode: "وضع الساعة",
          minuteMode: "وضع الدقيقة",
          keyboardHint: "استخدم الأسهم.",
        }}
      />,
    );

    expect(
      screen.getByRole("group", { name: /قرص, وضع الساعة/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "ساعة" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "دقيقة" })).toBeInTheDocument();
    expect(screen.getAllByText("٠٩").length).toBeGreaterThan(0);
  });

  it("lets ColorPicker localize sliders, actions and swatches", async () => {
    const user = userEvent.setup();
    vi.stubGlobal(
      "EyeDropper",
      class {
        open() {
          return Promise.resolve({ sRGBHex: "#123456" });
        }
      },
    );
    render(
      <ColorPicker
        aria-label="Màu"
        defaultValue="#ff0000"
        clearable
        required
        showEyeDropper
        swatches={["#ff0000"]}
        labels={{
          chooseColor: "Chọn màu",
          required: "Bắt buộc",
          saturationBrightness: "Độ bão hòa và độ sáng",
          saturationBrightnessValue: ({ saturation, brightness, hex }) =>
            `Bão hòa ${saturation}%, sáng ${brightness}%, ${hex}`,
          hue: "Sắc độ",
          hueValue: (degrees) => `${degrees} độ`,
          hexColor: "Mã hex",
          hexPlaceholder: "#ABCDEF",
          pickColorFromScreen: "Lấy màu trên màn hình",
          clear: "Xóa",
          useSwatch: (swatch) => `Dùng ${swatch}`,
        }}
      />,
    );

    expect(screen.getByText("Bắt buộc")).toHaveClass("sr-only");
    await user.click(screen.getByRole("button", { name: "Màu" }));
    expect(
      await screen.findByRole("dialog", { name: "Chọn màu" }),
    ).toBeInTheDocument();
    expect(
      screen
        .getByRole("slider", { name: "Độ bão hòa và độ sáng" })
        .getAttribute("aria-valuetext"),
    ).toMatch(/Bão hòa \d+%, sáng \d+%,/);
    expect(
      screen
        .getByRole("slider", { name: "Sắc độ" })
        .getAttribute("aria-valuetext"),
    ).toMatch(/\d+ độ/);
    expect(screen.getByRole("textbox", { name: "Mã hex" })).toHaveAttribute(
      "placeholder",
      "#ABCDEF",
    );
    expect(
      screen.getByRole("button", { name: "Lấy màu trên màn hình" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Dùng #ff0000" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Xóa" })).toBeInTheDocument();
  });

  it("lets FileUpload localize hints, rejections and file actions", () => {
    const { container } = render(
      <FileUpload
        label="Tệp"
        locale="vi-VN"
        required
        accept=".pdf"
        maxSize={1024}
        maxFiles={2}
        defaultFiles={[new File(["x"], "report.pdf", { type: "application/pdf" })]}
        labels={{
          dropFiles: "Kéo tệp vào đây hoặc",
          browse: "chọn tệp",
          oneFile: "Một tệp",
          upToFiles: (count) => `Tối đa ${count} tệp`,
          anyFileType: "Mọi loại tệp",
          upToPerFile: (size) => `Tối đa ${size} mỗi tệp`,
          supportedFiles: "Các tệp hỗ trợ",
          fileTypeRejected: (file) => `"${file.name}" không đúng loại.`,
          fileTooLarge: (file, max) => `"${file.name}" vượt quá ${max}.`,
          onlyOneFile: "Chỉ một tệp.",
          tooManyFiles: (max) => `Chỉ tối đa ${max} tệp.`,
          selectedFiles: "Tệp đã chọn",
          removeFile: (name) => `Xóa ${name}`,
          required: "Bắt buộc",
        }}
      />,
    );

    expect(screen.getByText("Bắt buộc")).toHaveClass("sr-only");
    expect(
      screen.getByRole("button", { name: /Kéo tệp vào đây hoặc chọn tệp/ }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Tối đa 1 KB mỗi tệp/)).toBeInTheDocument();
    expect(screen.getByText(/Tối đa 2 tệp/)).toBeInTheDocument();
    expect(screen.getByRole("list", { name: "Tệp đã chọn" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Xóa report.pdf" }),
    ).toBeInTheDocument();

    const input = container.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;
    fireEvent.change(input, {
      target: {
        files: [new File(["x"], "bad.txt", { type: "text/plain" })],
      },
    });

    expect(screen.getByRole("alert")).toHaveTextContent(
      '"bad.txt" không đúng loại.',
    );
  });

  it("lets Tiptap localize toolbar actions and the link prompt", async () => {
    const user = userEvent.setup();
    const prompt = vi.spyOn(window, "prompt").mockReturnValue("https://example.com");
    render(
      <Tiptap
        ariaLabel="Ghi chú"
        labels={{
          toolbar: "Định dạng",
          linkPrompt: "URL liên kết",
          bold: "Đậm",
          italic: "Nghiêng",
          underline: "Gạch chân",
          strikethrough: "Gạch ngang",
          bulletList: "Danh sách chấm",
          numberedList: "Danh sách số",
          quote: "Trích dẫn",
          inlineCode: "Mã nội dòng",
          link: "Liên kết",
          undo: "Hoàn tác",
          redo: "Làm lại",
        }}
      />,
    );

    expect(
      screen.getByRole("toolbar", { name: "Định dạng" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Đậm" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Danh sách chấm" }),
    ).toBeInTheDocument();
    const link = screen.getByRole("button", { name: "Liên kết" });
    await waitFor(() => expect(link).toBeEnabled());
    await user.click(link);
    expect(prompt).toHaveBeenCalledWith("URL liên kết");
  });

  it("lets Combobox localize option, clear and chip controls", async () => {
    const user = userEvent.setup();
    const { unmount } = render(
      <Combobox
        aria-label="Tùy chọn"
        options={[
          { value: "next", label: "Next.js" },
          { value: "vite", label: "Vite" },
        ]}
        labels={{
          showOptions: "Mở tùy chọn",
          clearSelection: "Xóa lựa chọn",
          remove: (label) => `Gỡ ${label}`,
        }}
      />,
    );

    await user.click(screen.getByRole("combobox", { name: "Tùy chọn" }));
    await user.keyboard("Next");
    await user.click(await screen.findByRole("option", { name: "Next.js" }));
    expect(
      screen.getByRole("button", { name: "Mở tùy chọn" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Xóa lựa chọn" }),
    ).toBeInTheDocument();
    unmount();

    render(
      <Combobox
        multiple
        aria-label="Nhiều lựa chọn"
        defaultValue={["next"]}
        options={[{ value: "next", label: "Next.js" }]}
        labels={{
          showOptions: "Mở tùy chọn",
          clearSelection: "Xóa lựa chọn",
          remove: (label) => `Gỡ ${label}`,
        }}
      />,
    );
    expect(
      screen.getByRole("button", { name: "Gỡ Next.js" }),
    ).toBeInTheDocument();
  });

  it("lets Pagination localize navigation and page announcements", () => {
    render(
      <Pagination
        page={2}
        pageCount={5}
        labels={{
          previous: "Trang trước",
          next: "Trang sau",
          page: (page) => `Trang ${page}`,
          current: "(hiện tại)",
        }}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Trang trước" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Trang sau" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Trang 2" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByText("(hiện tại)")).toHaveClass("sr-only");
  });

  it("lets DataTable localize summaries, row labels and pagination", () => {
    const columns = [
      {
        key: "name",
        header: "Name",
        render: (row: { id: string; name: string }) => row.name,
      },
    ];
    const rows = [
      { id: "a", name: "Alpha" },
      { id: "b", name: "Beta" },
    ];
    const { unmount } = render(
      <DataTable
        caption="Rows"
        columns={columns}
        rows={rows}
        getRowId={(row) => row.id}
        searchable
        selectable
        pageSize={1}
        labels={{
          filteredCount: ({ loaded, total }) =>
            `${loaded}/${total} bản ghi`,
          selectRow: (id) => `Chọn hàng ${id}`,
          pagination: {
            previous: "Trang trước",
            next: "Trang sau",
            page: (page) => `Trang ${page}`,
          },
        }}
      />,
    );

    expect(screen.getByText(/\d+\/\d+ bản ghi/)).toBeInTheDocument();
    expect(
      screen.getByRole("checkbox", { name: /Chọn hàng/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Trang trước" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Trang 2" })).toBeInTheDocument();
    unmount();

    render(
      <DataTable
        caption="Rows"
        columns={columns}
        rows={rows}
        loading
        searchable
        labels={{ loading: "Đang tải…" }}
      />,
    );
    expect(screen.getByText("Đang tải…")).toBeInTheDocument();
  });

  it("lets NumberField and OTPField localize control labels", () => {
    const { unmount } = render(
      <NumberField
        label="Số lượng"
        labels={{ decrease: "Giảm", increase: "Tăng" }}
      />,
    );
    expect(screen.getByRole("button", { name: "Giảm" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Tăng" })).toBeInTheDocument();
    unmount();

    render(
      <OTPField
        label="Mã OTP"
        length={4}
        labels={{ digit: (index, length) => `Ô ${index + 1}/${length}` }}
      />,
    );
    expect(screen.getByRole("textbox", { name: "Mã OTP" })).toBeInTheDocument();
    expect(screen.getByLabelText("Ô 2/4")).toBeInTheDocument();
    expect(screen.getByLabelText("Ô 4/4")).toBeInTheDocument();
  });

  it("lets Sidebar and MobileNav localize shell controls", async () => {
    const user = userEvent.setup();
    const { unmount } = render(
      <Sidebar
        groups={[]}
        labels={{
          collapse: "Thu gọn thanh bên",
          expand: "Mở rộng thanh bên",
        }}
      />,
    );
    await user.click(
      screen.getByRole("button", { name: "Thu gọn thanh bên" }),
    );
    expect(
      screen.getByRole("button", { name: "Mở rộng thanh bên" }),
    ).toBeInTheDocument();
    unmount();

    render(
      <MobileNav
        items={[{ value: "home", label: "Trang chủ" }]}
        labels={{
          openMenu: "Mở menu",
          navigation: "Điều hướng di động",
          menu: "Trình đơn",
          close: "Đóng trình đơn",
        }}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Mở menu" }));
    expect(
      await screen.findByRole("dialog", { name: "Trình đơn" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Điều hướng di động" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Đóng trình đơn" }),
    ).toBeInTheDocument();
  });

  it("lets Dialog, StatCard, FormField and Toaster localize built-in labels", async () => {
    const user = userEvent.setup();
    const { unmount } = render(
      <Dialog
        defaultOpen
        title="Thông báo"
        labels={{ close: "Đóng hộp thoại" }}
      >
        Nội dung
      </Dialog>,
    );
    expect(
      screen.getByRole("button", { name: "Đóng hộp thoại" }),
    ).toBeInTheDocument();
    unmount();

    const stat = render(
      <StatCard
        label="Doanh thu"
        value="100"
        trend={{ value: 12, direction: "up" }}
        labels={{ up: "Tăng", down: "Giảm", flat: "Không đổi" }}
      />,
    );
    expect(screen.getByText("Tăng")).toHaveClass("sr-only");
    stat.unmount();

    function FormFieldDemo() {
      const form = useForm<{ email: string }>({
        defaultValues: { email: "" },
      });
      return (
        <>
          <FormField
            control={form.control}
            name="email"
            label="Email"
            labels={{ invalid: "Giá trị không hợp lệ" }}
            render={({ field }) => <input {...field} />}
          />
          <button
            type="button"
            onClick={() => form.setError("email", { type: "validate" })}
          >
            Lỗi
          </button>
        </>
      );
    }
    const formView = render(<FormFieldDemo />);
    await user.click(screen.getByRole("button", { name: "Lỗi" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Giá trị không hợp lệ",
    );
    formView.unmount();

    render(
      <Toaster
        containerAriaLabel="Thông báo"
        closeButtonAriaLabel="Đóng thông báo"
      />,
    );
    expect(
      screen.getByRole("region", { name: /Thông báo/ }),
    ).toBeInTheDocument();
  });
});
