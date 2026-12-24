(() => {
  'use strict';

  const STORAGE_KEY = 'junpuii_lang';
  const ZALO_PHONE = '0943786864';
  const CONTACT_EMAIL = 'junbui1809@gmail.com';
  const MAX_NOTE_LEN = 600;

  const reducedMotionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerMQ = window.matchMedia('(hover: hover) and (pointer: fine)');

  const isReducedMotion = () => reducedMotionMQ.matches;
  const isFinePointer = () => finePointerMQ.matches;

  /* ------------------------------------------------------------------------
     Authentic Critically-Damped / Under-Damped Spring Solver
     ------------------------------------------------------------------------ */
  function createSpring(initial, { response = 0.34, damping = 1.0 } = {}) {
    let value = initial;
    let target = initial;
    let velocity = 0;

    return {
      get value() { return value; },
      get target() { return target; },
      setTarget(next, nextVelocity) {
        target = next;
        if (typeof nextVelocity === 'number') velocity = nextVelocity;
      },
      snap(next) {
        value = next;
        target = next;
        velocity = 0;
      },
      step(dt) {
        if (isReducedMotion()) {
          value = target;
          velocity = 0;
          return true;
        }
        const safeDt = Math.min(dt, 0.032);
        const omega = (2 * Math.PI) / response;
        const k = omega * omega;
        const c = 2 * damping * omega;
        const displacement = value - target;
        const accel = -k * displacement - c * velocity;
        velocity += accel * safeDt;
        value += velocity * safeDt;

        if (Math.abs(value - target) < 0.002 && Math.abs(velocity) < 0.01) {
          value = target;
          velocity = 0;
          return true;
        }
        return false;
      },
    };
  }

  /* Spring loop manager (auto-sleeps when settled = zero idle CPU) */
  const activeSprings = new Set();
  let springRaf = 0;
  let lastSpringTs = 0;

  function tickSprings(ts) {
    const dt = lastSpringTs ? (ts - lastSpringTs) / 1000 : 1 / 60;
    lastSpringTs = ts;
    for (const task of Array.from(activeSprings)) {
      const done = task.update(dt);
      if (done) activeSprings.delete(task);
    }
    if (activeSprings.size > 0) {
      springRaf = requestAnimationFrame(tickSprings);
    } else {
      springRaf = 0;
      lastSpringTs = 0;
    }
  }

  function scheduleSpring(task) {
    activeSprings.add(task);
    if (!springRaf) {
      lastSpringTs = 0;
      springRaf = requestAnimationFrame(tickSprings);
    }
  }

  /* Apple exponential-decay momentum projection & rubber-band damping */
  function projectMomentum(velocityPxPerSec, decel = 0.996) {
    return (velocityPxPerSec / 1000) * decel / (1 - decel);
  }

  function rubberband(overshoot, dim, c = 0.55) {
    return (overshoot * dim * c) / (dim + c * Math.abs(overshoot));
  }

  /* ------------------------------------------------------------------------
     Project Galleries & Bilingual Dictionary (real facts only)
     ------------------------------------------------------------------------ */
  const GALLERIES = {
    hotel: {
      title: 'Grand Hotel Booking',
      images: [
        { src: 'assets/images/hotel-home.webp', vi: 'Trang chủ & tìm phòng trống', en: 'Home page & availability search' },
        { src: 'assets/images/hotel-rooms.webp', vi: 'Danh sách 28 phòng & bộ lọc', en: '28 rooms catalog & filters' },
        { src: 'assets/images/hotel-detail.webp', vi: 'Chi tiết phòng & kiểm tra quỹ phòng', en: 'Room details & availability check' },
        { src: 'assets/images/hotel-booking.webp', vi: 'Đặt phòng & tạm tính chi phí', en: 'Booking form & price breakdown' },
        { src: 'assets/images/hotel-lookup.webp', vi: 'Tra cứu phiếu xác nhận đặt phòng', en: 'Reservation lookup console' },
        { src: 'assets/images/hotel-login.webp', vi: 'Cổng đăng nhập & đăng ký', en: 'Sign-in & registration portal' },
      ],
    },
    meal: {
      title: '9MEAL9LIFE',
      images: [
        { src: 'assets/images/meal-home.webp', vi: 'Trang chủ 9MEAL9LIFE', en: '9MEAL9LIFE home page' },
        { src: 'assets/images/meal-products.webp', vi: 'Cửa hàng 157 sản phẩm & bộ lọc', en: '157-product store & category filters' },
        { src: 'assets/images/meal-fridge.webp', vi: 'Tủ lạnh thông minh gợi ý món', en: 'Smart fridge meal recommender' },
        { src: 'assets/images/meal-blog.webp', vi: 'Cẩm nang ẩm thực & thêm nguyên liệu nhanh', en: 'Recipe-to-cart cooking guide' },
        { src: 'assets/images/meal-login.webp', vi: 'Đăng nhập tài khoản', en: 'Account sign-in' },
      ],
    },
  };

  const POSTER_DETAILS = {
    vi: [
      {
        label: 'Bước 01 — Tiếp nhận yêu cầu',
        text: 'Người dùng gửi album ảnh phòng và mô tả ngắn ngay trong Telegram Bot. Hệ thống chỉ phản hồi đúng ID đã cấp phép và chờ xác nhận trước khi chạy.',
      },
      {
        label: 'Bước 02 — Gemini AI soạn nội dung song ngữ',
        text: 'Tự động viết lại bài đăng tiếng Việt cho nhóm nội địa và tiếng Anh cho Marketplace theo bộ quy tắc định dạng riêng, giảm lặp nội dung khi đăng nhiều nơi.',
      },
      {
        label: 'Bước 03 — Chuẩn hóa ảnh & tự dọn dữ liệu tạm',
        text: 'Hệ thống tự chuẩn hóa định dạng, làm sạch thông tin ẩn của ảnh trước khi tải lên và xóa thư mục tạm sau mỗi lượt đăng để không chiếm dung lượng máy.',
      },
      {
        label: 'Bước 04 — Đăng bài tự động qua trình duyệt',
        text: 'Thao tác trình duyệt bằng hồ sơ Chrome riêng đã đăng nhập sẵn, hỗ trợ đăng vào nhóm ghim cố định và Facebook Marketplace kèm danh sách nhóm quản lý theo từng khu vực.',
      },
    ],
    en: [
      {
        label: 'Step 01 — Receive request via Telegram',
        text: 'The operator sends room photos and brief notes inside the Telegram Bot. Access is restricted to the authorized user ID and waits for approval before running.',
      },
      {
        label: 'Step 02 — Bilingual drafting with Gemini AI',
        text: 'Generates both Vietnamese posts for local groups and English listings for Marketplace following custom formatting rules.',
      },
      {
        label: 'Step 03 — Image prep & automatic cleanup',
        text: 'Pillow prepares images before upload and cleans up temporary media automatically after each run to keep disk usage tidy.',
      },
      {
        label: 'Step 04 — Publish via Playwright Chrome',
        text: 'Uses a dedicated signed-in Chrome profile to publish into pinned groups and Facebook Marketplace alongside area-organized group lists.',
      },
    ],
  };

  const I18N = {
    vi: {
      'meta.title': 'Thiết kế Website & Công cụ Tự động hóa',
      'meta.description': 'Thiết kế website bán hàng, đặt phòng, hệ thống quản lý nội bộ và công cụ tự động hóa tích hợp AI theo yêu cầu.',
      'nav.skip': 'Bỏ qua đến nội dung chính',
      'nav.ariaMain': 'Điều hướng chính',
      'nav.ariaLang': 'Chọn ngôn ngữ',
      'nav.ariaMenuOpen': 'Mở menu điều hướng',
      'nav.ariaMenuClose': 'Đóng menu',
      'nav.ariaMobile': 'Menu di động',
      'nav.drawerTitle': 'Điều hướng',
      'nav.work': 'Dự án',
      'nav.services': 'Dịch vụ',
      'nav.packages': 'Gói dịch vụ',
      'nav.support': 'Hỗ trợ',
      'nav.process': 'Quy trình',
      'nav.faq': 'Hỏi đáp',
      'nav.contact': 'Liên hệ',
      'nav.cta': 'Trao đổi',
      'hero.status': 'Nhận dự án tại TP.\u00a0HCM & từ xa',
      'hero.title': 'Website và công\u00a0cụ tự\u00a0động\u00a0hóa được thiết\u00a0kế để vận\u00a0hành thật.',
      'hero.lead': 'Xây dựng website bán hàng, đặt phòng, trang quản trị nội bộ và công\u00a0cụ tích hợp AI gọn nhẹ — báo giá theo yêu\u00a0cầu và hỗ trợ rõ ràng sau bàn\u00a0giao.',
      'hero.ctaPrimary': 'Nhắn trao đổi nhu cầu',
      'hero.ctaSecondary': 'Xem dự án thực tế',
      'hero.meta1Label': 'Hình thức hợp tác',
      'hero.meta1Val': 'Làm việc trực tiếp, báo giá theo yêu\u00a0cầu',
      'hero.meta2Label': 'Khu vực làm\u00a0việc',
      'hero.meta2Val': 'TP.\u00a0Hồ\u00a0Chí\u00a0Minh & từ xa toàn\u00a0quốc',
      'hero.meta2Desc': 'Trao đổi trực tiếp tại TP.\u00a0HCM hoặc làm việc trực tuyến linh hoạt.',
      'hero.ariaPreview': 'Xem trước dự án',
      'hero.ariaZoom': 'Phóng to ảnh xem trước',
      'hero.zoomHint': 'Phóng to',
      'hero.previewHotelDesc': 'Đặt phòng, tra cứu đơn & quản trị khách\u00a0sạn',
      'hero.previewMealDesc': 'Cửa hàng thực phẩm & trợ lý Bếp Trưởng AI',
      'hero.previewPosterDesc': 'Telegram Bot, Gemini AI & tự động đăng tin',
      'hero.countPhotos': '{n} ảnh',
      'hero.countFlow': '4 bước',
      'stage.poster.n1': 'Telegram Bot',
      'stage.poster.d1': 'Nhận ảnh & duyệt bài từ xa',
      'stage.poster.n2': 'Gemini AI',
      'stage.poster.d2': 'Soạn song ngữ Việt – Anh',
      'stage.poster.n3': 'Xử lý hình ảnh',
      'stage.poster.d3': 'Chuẩn hóa & tự dọn dữ liệu tạm',
      'stage.poster.n4': 'Tự động trình duyệt',
      'stage.poster.d4': 'Đăng nhóm & Facebook Marketplace',
      'stage.poster.cta': 'Xem chi tiết quy trình',
      'profile.p1Label': 'Bàn giao trọn gói',
      'profile.p1Val': 'Mã nguồn, dữ liệu & hướng dẫn',
      'profile.p1Desc': 'Làm trọn gói từ giao diện, trang quản trị đến đưa website lên chạy ổn định.',
      'work.title': 'Dự án thực tế',
      'work.subtitle': 'Chọn ảnh thu nhỏ để xem từng màn hình, hoặc nhấn trực tiếp vào khung ảnh để phóng to.',
      'work.viewSource': 'Xem mã nguồn',
      'work.ariaStack': 'Công nghệ sử dụng',
      'work.hotel.kind': 'Website đặt phòng & quản trị',
      'work.hotel.ariaZoom': 'Phóng to ảnh Grand Hotel Booking',
      'work.hotel.ariaThumbs': 'Chọn ảnh Grand Hotel Booking',
      'work.hotel.cap0': 'Trang chủ & tìm phòng trống',
      'work.hotel.summary': 'Hệ thống đặt phòng gồm giao diện khách hàng, tra cứu & hủy đơn trực tuyến và cổng quản trị phân quyền Quản trị viên / Lễ tân.',
      'work.hotel.f1': '28 phòng mẫu thuộc 7 hạng phòng, lọc theo giá & ngày trống',
      'work.hotel.f2': 'Đặt phòng trực tuyến kèm tạm tính chi phí & phiếu xác nhận',
      'work.hotel.f3': 'Trang quản trị phòng, đơn đặt và bảng thống kê vận hành',
      'work.hotel.f4': 'Bảo mật biểu mẫu, dữ liệu và giới hạn truy cập nhạy cảm',
      'work.hotel.inquire': 'Tư vấn web tương tự',
      'work.meal.kind': 'Website bán hàng & trợ lý AI',
      'work.meal.ariaZoom': 'Phóng to ảnh 9MEAL9LIFE',
      'work.meal.ariaThumbs': 'Chọn ảnh 9MEAL9LIFE',
      'work.meal.cap0': 'Trang chủ 9MEAL9LIFE',
      'work.meal.summary': 'Cửa hàng thực phẩm tươi sạch tích hợp trợ lý Bếp Trưởng AI (Groq / Gemini), gợi ý món từ nguyên liệu sẵn có và trang quản trị đa mục.',
      'work.meal.f1': '157 sản phẩm qua 8 danh mục, giỏ hàng & mã giảm giá',
      'work.meal.f2': 'Tủ lạnh AI gợi ý mâm cơm & liệt kê nguyên liệu cần mua thêm',
      'work.meal.f3': 'Thêm nhanh toàn bộ nguyên liệu từ công thức vào giỏ hàng',
      'work.meal.f4': 'Quản trị sản phẩm, đơn hàng, khách hàng & lịch sử AI',
      'work.meal.inquire': 'Tư vấn web tương tự',
      'work.poster.kind': 'Công cụ tự động hóa nội bộ',
      'work.poster.summary': 'Công\u00a0cụ tự động đăng tin cho thuê phòng lên Facebook Groups & Marketplace trực tiếp từ Telegram Bot.',
      'work.poster.flowTitle': 'Luồng vận hành thực tế',
      'work.poster.privateBadge': 'Mã nguồn riêng tư',
      'work.poster.s1Title': 'Gửi ảnh & thông tin qua Telegram',
      'work.poster.s1Desc': 'Chỉ tài khoản được cấp quyền mới điều khiển và duyệt bài từ xa.',
      'work.poster.s2Title': 'Gemini AI viết lại nội dung',
      'work.poster.s2Desc': 'Sinh song song bản tiếng Việt và tiếng Anh theo quy tắc riêng.',
      'work.poster.s3Title': 'Chuẩn hóa & xử lý hình ảnh',
      'work.poster.s3Desc': 'Chuẩn hóa ảnh trước khi đăng và tự xóa thư mục tạm sau mỗi lượt chạy.',
      'work.poster.s4Title': 'Đăng nhóm & Marketplace',
      'work.poster.s4Desc': 'Đăng vào các nhóm mục tiêu qua trình duyệt Chrome cấu hình riêng.',
      'work.poster.demoNote': 'Demo gửi riêng khi trao đổi',
      'work.poster.f1': 'Gửi ảnh, xem trước & duyệt bài từ xa qua Telegram',
      'work.poster.f2': 'Quét và phân loại nhóm Facebook theo từng khu\u00a0vực',
      'work.poster.f3': 'Tự động viết song song bài tiếng Việt & tiếng Anh',
      'work.poster.f4': 'Đóng gói nút khởi chạy nhanh trên máy tính Windows',
      'work.poster.requestDemo': 'Yêu cầu xem demo',
      'work.more.title': 'Dự án khác trên GitHub',
      'work.more.subtitle': 'Tự động cập nhật từ các kho mã nguồn công khai mới.',
      'work.more.defaultKind': 'Dự án trên GitHub',
      'work.more.liveDemo': 'Xem trực tiếp',
      'work.more.inquire': 'Tư vấn tương tự',
      'services.title': 'Dịch vụ cung cấp',
      'services.subtitle': 'Làm đúng phần cần dùng, tránh tính năng dư thừa.',
      'services.choose': 'Chọn hạng mục này',
      'services.s1.title': 'Website kinh doanh & bán hàng',
      'services.s1.desc': 'Cho cửa hàng, cá nhân kinh doanh và doanh nghiệp nhỏ cần trang giới thiệu rõ ràng hoặc bán hàng trực tuyến.',
      'services.s1.i1': 'Trang giới thiệu dịch\u00a0vụ hoặc trang đích chạy quảng cáo',
      'services.s1.i2': 'Website cửa hàng có bộ lọc, giỏ hàng và đặt mua trực tuyến',
      'services.s1.i3': 'Mã giảm giá, theo dõi trạng thái đơn & khách hàng',
      'services.s1.i4': 'Trang quản trị tự cập nhật nội dung, giá & hình ảnh',
      'services.s2.title': 'Website đặt phòng & quản lý nội bộ',
      'services.s2.desc': 'Phù hợp khách sạn, căn hộ dịch vụ, phòng trọ mini, spa hoặc đội ngũ cần bảng điều khiển riêng.',
      'services.s2.i1': 'Xem phòng/dịch vụ, lọc theo tiêu chí & mức giá',
      'services.s2.i2': 'Đặt lịch, giữ phòng trực tuyến & tra cứu đơn',
      'services.s2.i3': 'Phân quyền riêng cho quản trị viên & nhân viên',
      'services.s2.i4': 'Bảng tổng hợp số liệu phục vụ vận hành hằng ngày',
      'services.s3.title': 'Công\u00a0cụ tự\u00a0động\u00a0hóa & tích hợp AI',
      'services.s3.desc': 'Giảm thao tác lặp lại hằng ngày bằng phần mềm viết riêng đúng quy trình làm\u00a0việc của bạn.',
      'services.s3.i1': 'Bot Telegram điều khiển, duyệt bài & gửi thông báo',
      'services.s3.i2': 'Tự động đăng bài, chuẩn hóa ảnh & tổng hợp dữ liệu',
      'services.s3.i3': 'Tích hợp Gemini / Groq AI soạn nội dung & hỏi đáp',
      'services.s3.i4': 'Đóng gói gọn nhẹ, mở chạy thuận tiện trên Windows',
      'services.s4.title': 'Nâng cấp, sửa lỗi & tối ưu web có sẵn',
      'services.s4.desc': 'Hỗ trợ website PHP/MySQL, React hoặc JavaScript đang gặp lỗi, giao diện cũ hoặc cần mở rộng tính năng.',
      'services.s4.i1': 'Sửa lỗi chức năng, dữ liệu & bố cục hiển thị',
      'services.s4.i2': 'Tối ưu hiển thị gọn mượt trên điện thoại',
      'services.s4.i3': 'Cải thiện tốc độ tải trang & dung lượng ảnh',
      'services.s4.i4': 'Rà soát bảo mật biểu mẫu, dữ liệu & phân quyền',
      'support.title': 'Cam\u00a0kết & hỗ trợ sau bàn\u00a0giao',
      'support.subtitle': 'Không chỉ bàn giao mã nguồn — phần quan trọng là giúp bạn vận hành ổn định sau khi đưa vào sử dụng.',
      'support.c1.title': 'Tư vấn đúng nhu cầu',
      'support.c1.desc': 'Nghe kỹ mục tiêu trước khi đề xuất, không vẽ thêm tính năng dư thừa.',
      'support.c2.title': 'Chuẩn điện thoại & máy tính',
      'support.c2.desc': 'Kiểm tra trên nhiều kích thước màn hình để khách thao tác dễ dàng.',
      'support.c3.title': 'Hỗ trợ tên miền & lưu trữ',
      'support.c3.desc': 'Hướng dẫn đăng ký tên miền, gói lưu trữ đứng tên bạn và đưa website lên chạy.',
      'support.c4.title': 'Bàn giao mã nguồn & dữ liệu',
      'support.c4.desc': 'Chuyển giao đầy đủ mã nguồn, cơ sở dữ liệu và tài khoản quản trị.',
      'support.c5.title': 'Hướng dẫn & hỗ trợ sau bàn giao',
      'support.c5.desc': 'Hướng dẫn tự quản lý nội dung, đơn hàng và hỗ trợ theo thỏa thuận.',
      'support.c6.title': 'Minh bạch phạm vi & bảo mật',
      'support.c6.desc': 'Chốt rõ tính năng, tiến độ và chi phí trước khi làm; giữ kín dữ liệu.',
      'packages.title': 'Các gói triển khai',
      'packages.subtitle': 'Chia theo đúng loại sản phẩm cần làm — mọi hạng mục đều báo giá theo yêu\u00a0cầu thực tế.',
      'packages.popular': 'Phổ biến',
      'packages.cta': 'Nhận báo giá hạng mục này',
      'packages.p1.name': 'Website giới thiệu',
      'packages.p1.fit': 'Trang giới thiệu dịch vụ, hồ sơ năng lực hoặc trang đích chạy quảng cáo — gọn nhẹ, không cần quản trị phức tạp.',
      'packages.p1.f1': 'Thiết kế 1 trang hoặc nhiều mục, chuẩn điện thoại & máy tính',
      'packages.p1.f2': 'Trưng bày dịch vụ, dự án, ảnh sản phẩm & nút Zalo/Email',
      'packages.p1.f3': 'Tối ưu tốc độ tải & thẻ hiển thị đẹp khi chia sẻ',
      'packages.p1.f4': 'Hỗ trợ gắn tên miền, đưa web lên mạng & hướng dẫn cập nhật',
      'packages.p2.name': 'Website bán hàng & đặt phòng',
      'packages.p2.fit': 'Website có giỏ hàng, đặt phòng/đặt lịch và trang quản trị riêng để tự vận hành hằng ngày.',
      'packages.p2.f1': 'Giao diện khách hàng kèm bộ lọc, giỏ hàng hoặc đặt phòng',
      'packages.p2.f2': 'Trang quản trị tiếng Việt tự sửa sản phẩm, phòng, giá & đơn',
      'packages.p2.f3': 'Phân quyền tài khoản nhân viên & bảo mật biểu mẫu, dữ liệu',
      'packages.p2.f4': 'Bàn giao đầy đủ mã nguồn, cơ sở dữ liệu & hướng dẫn',
      'packages.p3.name': 'Công\u00a0cụ tự\u00a0động\u00a0hóa & AI',
      'packages.p3.fit': 'Phần mềm, bot hoặc luồng tự động viết riêng giúp cắt giảm thao tác thủ công lặp lại mỗi ngày.',
      'packages.p3.f1': 'Khảo sát quy trình thực tế & thiết kế luồng tự động hóa riêng',
      'packages.p3.f2': 'Bot Telegram điều khiển từ xa, tự động trình duyệt & xử lý ảnh',
      'packages.p3.f3': 'Tích hợp AI (Gemini / Groq) soạn nội dung, phân loại hoặc hỏi đáp',
      'packages.p3.f4': 'Đóng gói dễ chạy trên Windows/máy chủ & tinh chỉnh thực tế',
      'process.title': 'Quy trình làm\u00a0việc',
      'process.subtitle': 'Rõ từng mốc để bạn chủ động theo dõi và góp ý trước khi nghiệm thu.',
      'process.s1.title': 'Trao đổi yêu cầu',
      'process.s1.desc': 'Làm rõ mục tiêu, mẫu tham khảo và danh sách tính năng.',
      'process.s2.title': 'Chốt phạm vi & chi phí',
      'process.s2.desc': 'Thống nhất hạng mục, tiến độ, báo giá và đặt cọc.',
      'process.s3.title': 'Dựng bản xem trước',
      'process.s3.desc': 'Triển khai giao diện và các luồng chính để bạn góp ý sớm.',
      'process.s4.title': 'Hoàn thiện & kiểm thử',
      'process.s4.desc': 'Chỉnh theo góp ý, kiểm tra kỹ trên điện thoại, máy tính & sửa lỗi.',
      'process.s5.title': 'Bàn giao & hỗ trợ',
      'process.s5.desc': 'Cài đặt lên máy\u00a0chủ, chuyển giao mã nguồn & hướng dẫn.',
      'faq.title': 'Câu hỏi thường gặp',
      'faq.subtitle': 'Những điều khách hàng hay hỏi trước khi bắt đầu dự án website hoặc công\u00a0cụ tự\u00a0động\u00a0hóa.',
      'faq.nudge': 'Còn câu hỏi khác? Nhắn trực tiếp',
      'faq.q1.q': 'Chưa có tên miền và gói lưu trữ (hosting) thì làm thế nào?',
      'faq.q1.a': 'Không vấn đề gì. Mình tư vấn gói tên miền và lưu trữ phù hợp để bạn đứng tên sở hữu trực tiếp, sau đó hỗ trợ cài đặt và đưa website lên hoạt động hoàn chỉnh.',
      'faq.q2.q': 'Chi phí và hình thức thanh toán ra sao?',
      'faq.q2.a': 'Mỗi dự án được báo giá riêng theo số lượng trang và tính năng thực tế. Quy trình chuẩn là đặt cọc một phần theo thỏa thuận để bắt đầu, kiểm tra bản xem trước ổn định rồi mới thanh toán phần còn lại khi bàn\u00a0giao.',
      'faq.q3.q': 'Thời gian hoàn thiện mất khoảng bao lâu?',
      'faq.q3.a': 'Tùy độ phức tạp: trang giới thiệu thường nhanh hơn website bán hàng, đặt phòng có trang quản trị hoặc công\u00a0cụ tự\u00a0động\u00a0hóa. Thời hạn cụ thể luôn được chốt rõ trước khi bắt đầu.',
      'faq.q4.q': 'Làm xong có phát sinh thêm tính năng mới được không?',
      'faq.q4.a': 'Được. Mã nguồn được tổ chức rõ ràng để dễ mở rộng sau này. Nếu có yêu\u00a0cầu mới ngoài danh sách đã chốt ban đầu, mình báo trước chi phí và thời gian làm thêm để bạn chủ động quyết định.',
      'faq.q5.q': 'Không rành kỹ thuật thì có tự quản lý được không?',
      'faq.q5.a': 'Với website có trang quản trị, bạn tự thêm hoặc sửa sản phẩm, phòng, giá và xem đơn hàng ngay trên giao diện tiếng Việt. Khi bàn\u00a0giao luôn kèm hướng dẫn sử dụng chi tiết.',
      'faq.q6.q': 'Sau khi bàn giao có được hỗ trợ sửa lỗi không?',
      'faq.q6.a': 'Có. Phạm vi hỗ trợ và sửa lỗi kỹ thuật sau bàn\u00a0giao được thống nhất rõ ngay khi chốt dự án, để bạn yên tâm khi đưa vào vận hành.',
      'contact.title': 'Bắt đầu trao đổi dự án',
      'contact.lead': 'Nhắn trực tiếp qua Zalo, Email, Facebook hoặc soạn nhanh yêu\u00a0cầu bằng biểu mẫu đi kèm.',
      'contact.zaloLabel': 'Zalo / Điện thoại',
      'contact.locationLabel': 'Địa điểm',
      'contact.locationVal': 'TP.\u00a0Hồ\u00a0Chí\u00a0Minh, Việt Nam',
      'contact.directNote': 'Làm việc trực tiếp — thống nhất rõ phạm vi, tiến độ và chi phí trước khi triển khai.',
      'contact.copyPhone': 'Sao chép số điện thoại',
      'contact.callPhone': 'Gọi trực tiếp 0943786864',
      'contact.drawerCall': 'Gọi 0943786864',
      'contact.copyEmail': 'Sao chép email',
      'form.title': 'Gửi yêu\u00a0cầu dự án',
      'form.nameLabel': 'Tên của bạn',
      'form.namePlaceholder': 'Ví dụ: Anh Minh / Chị Lan',
      'form.serviceLabel': 'Hạng mục quan tâm',
      'form.optEcommerce': 'Website kinh doanh & bán hàng',
      'form.optBooking': 'Website đặt phòng & quản lý nội bộ',
      'form.optAutomation': 'Công cụ tự động hóa & tích hợp AI',
      'form.optMaintenance': 'Nâng cấp, sửa lỗi & tối ưu web có sẵn',
      'form.optOther': 'Nhu cầu khác',
      'form.packageLabel': 'Phạm vi dự án',
      'form.pkgUnsure': 'Cần tư vấn chọn phạm vi phù hợp',
      'form.pkgShowcase': 'Website giới thiệu (không cần trang quản trị)',
      'form.pkgWebapp': 'Website bán hàng / Đặt phòng (có trang quản trị)',
      'form.pkgAutomation': 'Công cụ tự động hóa & tích hợp AI',
      'form.noteLabel': 'Mô tả ngắn nhu cầu',
      'form.notePlaceholder': 'Ngành nghề, tính năng cần có hoặc đường dẫn tham khảo...',
      'form.refHotel': 'Quan tâm website đặt phòng & quản trị tương tự Grand Hotel Booking.',
      'form.refMeal': 'Quan tâm website bán hàng tích hợp AI tương tự 9MEAL9LIFE.',
      'form.refPoster': 'Muốn xem demo thực tế công cụ tự động đăng bài FB Room Poster.',
      'form.refCustom': 'Quan tâm dự án tương tự {title}.',
      'form.previewToggle': 'Xem trước nội dung tin nhắn',
      'form.sendZalo': 'Sao chép & mở Zalo',
      'form.sendEmail': 'Gửi qua Email',
      'form.copyOnly': 'Sao chép',
      'form.copiedBtn': 'Đã sao chép',
      'form.hint': 'Nội dung được tạo ngay trên trình duyệt, không lưu lên máy\u00a0chủ trung\u00a0gian.',
      'footer.tagline': 'Thiết kế website & công\u00a0cụ tự\u00a0động\u00a0hóa theo yêu\u00a0cầu.',
      'footer.top': 'Về đầu trang',
      'lightbox.close': 'Đóng',
      'lightbox.prev': 'Ảnh trước',
      'lightbox.next': 'Ảnh tiếp',
      'lightbox.ariaDots': 'Chọn ảnh',
      'toast.copied': 'Đã sao chép nội dung tin nhắn.',
      'toast.copiedValue': 'Đã sao chép {val}.',
      'toast.zalo': 'Đã sao chép — dán vào Zalo vừa mở để gửi.',
      'toast.prefilled': 'Đã chọn sẵn hạng mục trong biểu mẫu.',
      'toast.copyFail': 'Không thể tự sao chép. Vui lòng gửi qua Email hoặc Zalo 0943786864.',
    },
    en: {
      'meta.title': 'Web Development & Automation Services',
      'meta.description': 'Custom e-commerce websites, booking platforms, internal dashboards, and AI automation tools built to order.',
      'nav.skip': 'Skip to main content',
      'nav.ariaMain': 'Primary navigation',
      'nav.ariaLang': 'Language selector',
      'nav.ariaMenuOpen': 'Open navigation menu',
      'nav.ariaMenuClose': 'Close menu',
      'nav.ariaMobile': 'Mobile menu',
      'nav.drawerTitle': 'Navigation',
      'nav.work': 'Projects',
      'nav.services': 'Services',
      'nav.packages': 'Packages',
      'nav.support': 'Support',
      'nav.process': 'Process',
      'nav.faq': 'FAQ',
      'nav.contact': 'Contact',
      'nav.cta': 'Inquire',
      'hero.status': 'Taking projects · HCMC & remote',
      'hero.title': 'Websites and automation tools built to run real operations.',
      'hero.lead': 'Custom online stores, booking platforms, admin dashboards, and lightweight AI workflows — quoted to scope and supported after handover.',
      'hero.ctaPrimary': 'Discuss your project',
      'hero.ctaSecondary': 'View projects',
      'hero.meta1Label': 'Collaboration',
      'hero.meta1Val': 'Direct collaboration, custom quotes',
      'hero.meta2Label': 'Availability',
      'hero.meta2Val': 'Ho Chi Minh City & remote',
      'hero.meta2Desc': 'Meet in person in HCMC or collaborate remotely anywhere.',
      'hero.ariaPreview': 'Project preview',
      'hero.ariaZoom': 'Enlarge preview screenshot',
      'hero.zoomHint': 'Enlarge',
      'hero.previewHotelDesc': 'Hotel booking, lookup & staff console',
      'hero.previewMealDesc': 'Food store with smart fridge & AI chef',
      'hero.previewPosterDesc': 'Telegram bot, Gemini AI & auto-posting',
      'hero.countPhotos': '{n} shots',
      'hero.countFlow': '4 steps',
      'stage.poster.n1': 'Telegram Bot',
      'stage.poster.d1': 'Upload photos & approve remotely',
      'stage.poster.n2': 'Gemini AI',
      'stage.poster.d2': 'Drafts VI & EN listings',
      'stage.poster.n3': 'Image prep',
      'stage.poster.d3': 'Normalize photos & auto-clean temp files',
      'stage.poster.n4': 'Browser automation',
      'stage.poster.d4': 'Publish to groups & Marketplace',
      'stage.poster.cta': 'Inspect workflow details',
      'profile.p1Label': 'Complete handover',
      'profile.p1Val': 'Source code, data & walkthrough',
      'profile.p1Desc': 'End-to-end delivery from UI and admin console to live deployment.',
      'work.title': 'Selected projects',
      'work.subtitle': 'Switch screens with thumbnails below, or click the main shot to enlarge.',
      'work.viewSource': 'View source',
      'work.ariaStack': 'Tech stack',
      'work.hotel.kind': 'Booking & management website',
      'work.hotel.ariaZoom': 'Enlarge Grand Hotel Booking screenshot',
      'work.hotel.ariaThumbs': 'Choose Grand Hotel Booking screenshot',
      'work.hotel.cap0': 'Home page & availability search',
      'work.hotel.summary': 'Complete hotel booking platform with guest storefront, online lookup & cancellation, JSON API, and Admin / Receptionist roles.',
      'work.hotel.f1': '28 sample rooms across 7 tiers with price & availability filters',
      'work.hotel.f2': 'Online booking flow with cost breakdown & confirmation slip',
      'work.hotel.f3': 'Admin console for rooms, bookings & operational overview',
      'work.hotel.f4': 'Form & database security with CSRF, PDO queries & rate limiting',
      'work.hotel.inquire': 'Ask about a similar site',
      'work.meal.kind': 'E-commerce & AI assistant',
      'work.meal.ariaZoom': 'Enlarge 9MEAL9LIFE screenshot',
      'work.meal.ariaThumbs': 'Choose 9MEAL9LIFE screenshot',
      'work.meal.cap0': '9MEAL9LIFE home page',
      'work.meal.summary': 'Fresh-food store combining an AI chef assistant (Groq / Gemini), fridge-based meal suggestions, and multi-module admin.',
      'work.meal.f1': '157 products across 8 categories, cart & promo codes',
      'work.meal.f2': 'Smart fridge suggests meal sets & missing ingredients',
      'work.meal.f3': 'One-click recipe-to-cart ingredient bundling',
      'work.meal.f4': 'Admin for products, orders, customers & AI logs',
      'work.meal.inquire': 'Ask about a similar site',
      'work.poster.kind': 'Internal automation tool',
      'work.poster.summary': 'Automates posting rental listings to Facebook Groups & Marketplace directly from a Telegram Bot.',
      'work.poster.flowTitle': 'Actual workflow',
      'work.poster.privateBadge': 'Private codebase',
      'work.poster.s1Title': 'Send photos & details on Telegram',
      'work.poster.s1Desc': 'Restricted to the authorized ID for remote control and approval.',
      'work.poster.s2Title': 'Gemini AI drafts captions',
      'work.poster.s2Desc': 'Generates Vietnamese and English versions using custom rules.',
      'work.poster.s3Title': 'Image preparation & cleanup',
      'work.poster.s3Desc': 'Processes photos before upload and clears temp files automatically.',
      'work.poster.s4Title': 'Post to groups & Marketplace',
      'work.poster.s4Desc': 'Publishes to target groups via a dedicated Chrome profile.',
      'work.poster.demoNote': 'Demo shared privately on request',
      'work.poster.f1': 'Remote upload, preview & approval via Telegram',
      'work.poster.f2': 'Scans and organizes Facebook groups by area',
      'work.poster.f3': 'Parallel Vietnamese & English listing drafts',
      'work.poster.f4': 'Packaged with one-click Windows launchers',
      'work.poster.requestDemo': 'Request a demo',
      'work.more.title': 'More projects on GitHub',
      'work.more.subtitle': 'Synced automatically from newly published repositories.',
      'work.more.defaultKind': 'GitHub project',
      'work.more.liveDemo': 'Live demo',
      'work.more.inquire': 'Ask about similar',
      'services.title': 'Services',
      'services.subtitle': 'Scoped around what you actually need — zero unnecessary bloat.',
      'services.choose': 'Select this service',
      'services.s1.title': 'Business & e-commerce websites',
      'services.s1.desc': 'For shops, independent sellers, and small businesses needing a clear presence or online store.',
      'services.s1.i1': 'Landing pages for ads or service showcases',
      'services.s1.i2': 'Online stores with filters, cart & checkout',
      'services.s1.i3': 'Vouchers, order tracking & customer records',
      'services.s1.i4': 'Admin panel to update items, prices & images',
      'services.s2.title': 'Booking & internal management systems',
      'services.s2.desc': 'For hotels, serviced apartments, clinics, spas, or teams needing operational dashboards.',
      'services.s2.i1': 'Listings with category, amenity & price filters',
      'services.s2.i2': 'Booking forms, reservations & status lookup',
      'services.s2.i3': 'Role-based permissions for admins & staff',
      'services.s2.i4': 'Overview dashboards for daily operations',
      'services.s3.title': 'Automation tools & AI integration',
      'services.s3.desc': 'Cut repetitive daily tasks with focused software built for your workflow.',
      'services.s3.i1': 'Telegram bots for commands, approvals & alerts',
      'services.s3.i2': 'Posting, image prep & data scripts',
      'services.s3.i3': 'Gemini / Groq AI drafting or Q&A',
      'services.s3.i4': 'Packaged Windows launchers for easy runs',
      'services.s4.title': 'Upgrades, bug fixes & optimization',
      'services.s4.desc': 'Support for existing PHP/MySQL, React, or JavaScript sites needing fixes or upgrades.',
      'services.s4.i1': 'Fix functional, database & layout bugs',
      'services.s4.i2': 'Smooth mobile responsiveness tuning',
      'services.s4.i3': 'Page speed & image payload optimization',
      'services.s4.i4': 'Security review for forms, queries & access control',
      'support.title': 'Commitments & post-launch support',
      'support.subtitle': 'Delivering files is only half the job — running reliably afterward matters just as much.',
      'support.c1.title': 'Practical scoping first',
      'support.c1.desc': 'Clarify business goals upfront so you never pay for unused features.',
      'support.c2.title': 'Mobile & desktop ready',
      'support.c2.desc': 'Checked across screen sizes so visitors navigate smoothly.',
      'support.c3.title': 'Domain & hosting setup',
      'support.c3.desc': 'Guidance registering your own domain/hosting and going live.',
      'support.c4.title': 'Full source & database handover',
      'support.c4.desc': 'Clean transfer of source code, database, and admin access.',
      'support.c5.title': 'Guides & post-launch support',
      'support.c5.desc': 'Practical walkthroughs plus bug-fix support per agreed terms.',
      'support.c6.title': 'Clear scope & data care',
      'support.c6.desc': 'Features, schedule, and quote locked upfront; credentials kept private.',
      'packages.title': 'Project scopes',
      'packages.subtitle': 'Grouped by what you actually need built — every project is custom-quoted to scope.',
      'packages.popular': 'Popular',
      'packages.cta': 'Request a quote',
      'packages.p1.name': 'Showcase website',
      'packages.p1.fit': 'Service showcases, portfolios, or ad landing pages — fast and focused without admin overhead.',
      'packages.p1.f1': 'Single- or multi-section layout tuned for mobile & desktop',
      'packages.p1.f2': 'Services, galleries, and direct Zalo/Email contact actions',
      'packages.p1.f3': 'Fast load performance and clean social sharing previews',
      'packages.p1.f4': 'Domain setup, live deployment, and basic editing walkthrough',
      'packages.p2.name': 'Store & booking website',
      'packages.p2.fit': 'Full web apps with shopping cart, booking flows, and an admin console for daily operations.',
      'packages.p2.f1': 'Customer storefront with search filters, cart, or online booking',
      'packages.p2.f2': 'Admin console to manage items, rooms, pricing, and orders',
      'packages.p2.f3': 'Staff role permissions plus baseline form and database security',
      'packages.p2.f4': 'Full source code, database handover, and operations guide',
      'packages.p3.name': 'Automation & AI tools',
      'packages.p3.fit': 'Bespoke bots, scripts, and AI workflows built to eliminate repetitive manual work.',
      'packages.p3.f1': 'Workflow audit and tailored automation architecture',
      'packages.p3.f2': 'Telegram bots, browser automation, and batch media processing',
      'packages.p3.f3': 'Gemini / Groq AI integration for drafting, sorting, or Q&A',
      'packages.p3.f4': 'Packaged for Windows or server runs with real-world tuning',
      'process.title': 'How we work',
      'process.subtitle': 'Clear milestones so you review early before final handover.',
      'process.s1.title': 'Discovery',
      'process.s1.desc': 'Align goals, references, and needed features.',
      'process.s2.title': 'Scope & quote',
      'process.s2.desc': 'Confirm deliverables, timeline, quote & deposit.',
      'process.s3.title': 'Working preview',
      'process.s3.desc': 'Build UI and core flows for early feedback.',
      'process.s4.title': 'Refinement & QA',
      'process.s4.desc': 'Revise, test mobile/desktop & fix bugs.',
      'process.s5.title': 'Handover & support',
      'process.s5.desc': 'Deploy live, transfer source & walkthrough.',
      'faq.title': 'Frequently asked questions',
      'faq.subtitle': 'Common questions before starting a web or automation project.',
      'faq.nudge': 'Have another question? Send a message',
      'faq.q1.q': 'What if I do not have a domain or hosting yet?',
      'faq.q1.a': 'No problem. I recommend suitable domain and hosting options registered under your own name, then handle setup and deployment.',
      'faq.q2.q': 'How are pricing and payment structured?',
      'faq.q2.a': 'Every project receives a custom quote based on actual scope. Typically an agreed deposit kicks off the work, and the balance is settled once the preview is approved and ready for handover.',
      'faq.q3.q': 'How long does a project usually take?',
      'faq.q3.a': 'It depends on complexity — a showcase site moves faster than a full e-commerce, booking platform, or automation tool. We lock a realistic timeline before starting.',
      'faq.q4.q': 'Can I add new features after launch?',
      'faq.q4.a': 'Yes. Code is structured for future updates. Any feature outside the original agreed scope is quoted clearly upfront before work begins.',
      'faq.q5.q': 'Can I manage content without technical skills?',
      'faq.q5.a': 'For projects with an admin panel, you can update products, rooms, pricing, and orders directly through the web interface. Handover always includes a practical walkthrough.',
      'faq.q6.q': 'Is bug-fix support included after handover?',
      'faq.q6.a': 'Yes. Post-launch bug-fix and support terms are agreed clearly when confirming the project scope.',
      'contact.title': 'Start a conversation',
      'contact.lead': 'Reach out via Zalo, Email, or Facebook, or compose a ready-to-send brief using the form.',
      'contact.zaloLabel': 'Zalo / Phone',
      'contact.locationLabel': 'Location',
      'contact.locationVal': 'Ho Chi Minh City, Vietnam',
      'contact.directNote': 'Direct collaboration — scope, timeline, and quote aligned clearly before work starts.',
      'contact.copyPhone': 'Copy phone number',
      'contact.callPhone': 'Call 0943786864',
      'contact.drawerCall': 'Call 0943786864',
      'contact.copyEmail': 'Copy email address',
      'form.title': 'Project brief',
      'form.nameLabel': 'Your name',
      'form.namePlaceholder': 'e.g. Alex / Minh',
      'form.serviceLabel': 'Service needed',
      'form.optEcommerce': 'Business & e-commerce website',
      'form.optBooking': 'Booking & internal management system',
      'form.optAutomation': 'Automation tool & AI integration',
      'form.optMaintenance': 'Upgrades, bug fixes & optimization',
      'form.optOther': 'Something else',
      'form.packageLabel': 'Project scope',
      'form.pkgUnsure': 'Help me choose the right scope',
      'form.pkgShowcase': 'Showcase website (no admin needed)',
      'form.pkgWebapp': 'Store / booking website (with admin console)',
      'form.pkgAutomation': 'Automation tools & AI integration',
      'form.noteLabel': 'Short project note',
      'form.notePlaceholder': 'Your business, needed features, or reference links...',
      'form.refHotel': 'Interested in a booking & admin site similar to Grand Hotel Booking.',
      'form.refMeal': 'Interested in an AI-assisted online store similar to 9MEAL9LIFE.',
      'form.refPoster': 'Would like to see a demo of the FB Room Poster automation tool.',
      'form.refCustom': 'Interested in a project similar to {title}.',
      'form.previewToggle': 'Preview message text',
      'form.sendZalo': 'Copy & open Zalo',
      'form.sendEmail': 'Send via Email',
      'form.copyOnly': 'Copy message',
      'form.copiedBtn': 'Copied',
      'form.hint': 'Composed locally in your browser — never stored on any server.',
      'footer.tagline': 'Custom websites and automation tools built to run.',
      'footer.top': 'Back to top',
      'lightbox.close': 'Close',
      'lightbox.prev': 'Previous image',
      'lightbox.next': 'Next image',
      'lightbox.ariaDots': 'Choose screenshot',
      'toast.copied': 'Message copied to clipboard.',
      'toast.copiedValue': 'Copied {val}.',
      'toast.zalo': 'Copied — paste it into the Zalo chat to send.',
      'toast.prefilled': 'Pre-filled your selection in the brief form.',
      'toast.copyFail': 'Could not copy automatically. Please use Email or Zalo 0943786864.',
    },
  };

  /* ------------------------------------------------------------------------
     State & Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let currentLang = 'vi';
  let activePreviewKey = 'hotel';
  let activePosterStep = 0;
  const activeProjectIndex = { hotel: 0, meal: 0 };

  let lbProject = 'hotel';
  let lbIndex = 0;
  let lbOpen = false;
  let lbFocusTimer = 0;
  let lbCloseTimer = 0;
  let lbDidDrag = false;
  let lastTriggerEl = null;

  let drawerOpen = false;
  let drawerFocusTimer = 0;
  let drawerCloseTimer = 0;

  let bodyScrollLocked = false;
  let lockedScrollY = 0;
  let toastTimer = 0;
  let formHighlightTimer = 0;
  let lastAutoNoteRef = '';
  let lastAutoNoteTitle = '';
  let lastAutoNoteText = '';
  let syncedProjects = [];
  let suppressShotClickUntil = 0;

  const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || key;

  function setBodyScrollLocked(shouldLock, { restoreScroll = true } = {}) {
    if (shouldLock === bodyScrollLocked) return;
    bodyScrollLocked = shouldLock;
    if (shouldLock) {
      lockedScrollY = window.scrollY || window.pageYOffset || 0;
      const sbWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.top = `-${lockedScrollY}px`;
      document.body.classList.add('is-locked');
      if (sbWidth > 0) document.body.style.paddingRight = `${sbWidth}px`;
    } else {
      document.body.classList.remove('is-locked');
      document.body.style.top = '';
      document.body.style.paddingRight = '';
      if (restoreScroll) {
        const html = document.documentElement;
        const prevBehavior = html.style.scrollBehavior;
        html.style.scrollBehavior = 'auto';
        void html.offsetHeight;
        window.scrollTo(0, lockedScrollY);
        requestAnimationFrame(() => {
          html.style.scrollBehavior = prevBehavior;
        });
      }
    }
  }

  function showToast(msg) {
    const toast = $('#toast');
    const text = $('#toast-text');
    if (!toast || !text) return;
    text.textContent = msg;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }

  async function copyText(str) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(str);
        return true;
      }
    } catch {
      /* fallback below */
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = str;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }

  /* ------------------------------------------------------------------------
     Spring Sliding Pill Controller (Nav, Lang Switch, Stage Tabs, WF Rail)
     ------------------------------------------------------------------------ */
  function createPillTracker(container, pill, getTarget, { axis = 'x', response = 0.32, damping = 0.86 } = {}) {
    if (!container || !pill) return { update: () => {}, snap: () => {} };

    const pos = createSpring(0, { response, damping });
    const size = createSpring(0, { response, damping });
    let initialized = false;

    const task = {
      update(dt) {
        const pDone = pos.step(dt);
        const sDone = size.step(dt);
        if (axis === 'x') {
          pill.style.transform = `translate3d(${pos.value.toFixed(2)}px, 0, 0)`;
          pill.style.width = `${Math.max(0, size.value).toFixed(2)}px`;
        } else {
          pill.style.transform = `translate3d(0, ${pos.value.toFixed(2)}px, 0)`;
          pill.style.height = `${Math.max(0, size.value).toFixed(2)}px`;
        }
        return pDone && sDone;
      },
    };

    function measureAndMove(instant = false) {
      const el = getTarget();
      if (!el || !el.offsetParent && el.offsetWidth === 0) {
        pill.classList.remove('is-visible');
        return;
      }
      const cRect = container.getBoundingClientRect();
      const tRect = el.getBoundingClientRect();
      const nextPos = axis === 'x'
        ? (tRect.left - cRect.left + (container.scrollLeft || 0))
        : (tRect.top - cRect.top);
      const nextSize = axis === 'x' ? tRect.width : tRect.height;

      pill.classList.add('is-visible');
      if (instant || !initialized || isReducedMotion()) {
        pos.snap(nextPos);
        size.snap(nextSize);
        task.update(0.016);
        initialized = true;
      } else {
        pos.setTarget(nextPos);
        size.setTarget(nextSize);
        scheduleSpring(task);
      }
    }

    return {
      update: () => measureAndMove(false),
      snap: () => measureAndMove(true),
    };
  }

  let langTracker;
  let stageTracker;
  let navTracker;
  let wfTracker;

  /* ------------------------------------------------------------------------
     i18n Application (100% DOM + dynamic state + aria/alt/placeholder)
     ------------------------------------------------------------------------ */
  function applyLang(lang, { persist = true } = {}) {
    currentLang = lang === 'en' ? 'en' : 'vi';
    document.documentElement.lang = currentLang;

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, currentLang);
      } catch {
        /* ignore storage error */
      }
    }

    const titleEl = $('title');
    if (titleEl) titleEl.textContent = t('meta.title');
    const metaDesc = $('#meta-description');
    if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));

    $$('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (I18N[currentLang][key] !== undefined) el.textContent = I18N[currentLang][key];
    });

    const copyBtn = $('#btn-copy');
    const copyLabel = $('#btn-copy-label');
    if (copyBtn && copyLabel && copyBtn.classList.contains('is-copied')) {
      copyLabel.textContent = t('form.copiedBtn');
    }

    $$('[data-i18n-aria]').forEach((el) => {
      const key = el.dataset.i18nAria;
      if (I18N[currentLang][key] !== undefined) el.setAttribute('aria-label', I18N[currentLang][key]);
    });

    $$('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (I18N[currentLang][key] !== undefined) el.setAttribute('placeholder', I18N[currentLang][key]);
    });

    $$('.lang-switch .seg-btn').forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    /* Sync dynamic thumbnails aria-label & alt */
    ['hotel', 'meal'].forEach((proj) => {
      const gallery = GALLERIES[proj];
      $$(`[data-switch-project="${proj}"]`).forEach((btn) => {
        const idx = Number(btn.dataset.switchIndex);
        const shot = gallery.images[idx];
        if (!shot) return;
        const caption = shot[currentLang];
        btn.setAttribute('aria-label', caption);
        const img = $('img', btn);
        if (img) img.setAttribute('alt', `${gallery.title} — ${caption}`);
      });
      renderProjectShot(proj, activeProjectIndex[proj], { animate: false });
    });

    renderStagePreview(activePreviewKey, { animate: false });
    renderPosterStep(activePosterStep, { animate: false });
    const noteEl = $('#f-note');
    if (noteEl && lastAutoNoteRef && noteEl.value === lastAutoNoteText) {
      const refMap = { hotel: 'form.refHotel', meal: 'form.refMeal', poster: 'form.refPoster' };
      let nextNote = '';
      if (lastAutoNoteRef === 'custom' && lastAutoNoteTitle) {
        nextNote = t('form.refCustom').replace('{title}', lastAutoNoteTitle);
      } else if (refMap[lastAutoNoteRef]) {
        nextNote = t(refMap[lastAutoNoteRef]);
      }
      if (nextNote) {
        noteEl.value = nextNote;
        lastAutoNoteText = nextNote;
      }
    }
    renderSyncedProjects();
    updateBriefPreview();
    renderLightboxContent();

    requestAnimationFrame(() => {
      if (langTracker) langTracker.update();
      if (stageTracker) stageTracker.snap();
      if (navTracker) navTracker.snap();
      if (wfTracker) wfTracker.snap();
    });
  }

  /* ------------------------------------------------------------------------
     Hero Stage Preview Switcher (WAI-ARIA Tabs + Roving Tabindex)
     ------------------------------------------------------------------------ */
  function renderStagePreview(key, { animate = true } = {}) {
    activePreviewKey = key;
    const panel = $('#stage-body-panel');
    const imgBtn = $('#stage-open');
    const img = $('#stage-img');
    const posterBox = $('#stage-poster-preview');
    const title = $('#stage-title');
    const desc = $('#stage-desc');
    const count = $('#stage-count');
    const zoomBtn = $('#stage-zoom-btn');

    $$('.stage-tabs .seg-btn').forEach((btn) => {
      const active = btn.dataset.preview === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      btn.setAttribute('tabindex', active ? '0' : '-1');
      if (active && panel) panel.setAttribute('aria-labelledby', btn.id);
    });

    if (stageTracker) stageTracker.update();

    if (key === 'poster') {
      if (imgBtn) imgBtn.hidden = true;
      if (posterBox) posterBox.hidden = false;
      if (zoomBtn) zoomBtn.hidden = true;
      if (title) title.textContent = 'FB Room Poster';
      if (desc) desc.textContent = t('hero.previewPosterDesc');
      if (count) count.textContent = t('hero.countFlow');
      return;
    }

    const gallery = GALLERIES[key];
    const shot = gallery.images[0];
    if (imgBtn) imgBtn.hidden = false;
    if (posterBox) posterBox.hidden = true;
    if (zoomBtn) zoomBtn.hidden = false;
    if (title) title.textContent = gallery.title;
    if (desc) desc.textContent = t(key === 'hotel' ? 'hero.previewHotelDesc' : 'hero.previewMealDesc');
    if (count) count.textContent = t('hero.countPhotos').replace('{n}', String(gallery.images.length));

    if (img) {
      if (animate && !isReducedMotion()) {
        img.classList.add('is-swapping');
        window.setTimeout(() => {
          img.src = shot.src;
          img.alt = `${gallery.title} — ${shot[currentLang]}`;
          img.classList.remove('is-swapping');
        }, 120);
      } else {
        img.src = shot.src;
        img.alt = `${gallery.title} — ${shot[currentLang]}`;
      }
    }
  }

  /* ------------------------------------------------------------------------
     Project Gallery Switcher
     ------------------------------------------------------------------------ */
  function renderProjectShot(proj, idx, { animate = true } = {}) {
    const gallery = GALLERIES[proj];
    if (!gallery) return;
    const safeIdx = ((idx % gallery.images.length) + gallery.images.length) % gallery.images.length;
    activeProjectIndex[proj] = safeIdx;
    const shot = gallery.images[safeIdx];

    const img = $(`#${proj}-active-img`);
    const caption = $(`#${proj}-shot-caption`);
    const counter = $(`#${proj}-counter`);

    if (img) {
      if (animate && !isReducedMotion() && img.getAttribute('src') !== shot.src) {
        img.classList.add('is-swapping');
        window.setTimeout(() => {
          img.src = shot.src;
          img.alt = `${gallery.title} — ${shot[currentLang]}`;
          img.classList.remove('is-swapping');
        }, 110);
      } else {
        img.src = shot.src;
        img.alt = `${gallery.title} — ${shot[currentLang]}`;
      }
    }

    if (caption) caption.textContent = shot[currentLang];
    if (counter) counter.textContent = `${safeIdx + 1} / ${gallery.images.length}`;

    $$(`[data-lightbox-project="${proj}"]`).forEach((btn) => {
      btn.dataset.lightboxIndex = String(safeIdx);
    });

    $$(`[data-switch-project="${proj}"]`).forEach((btn) => {
      const active = Number(btn.dataset.switchIndex) === safeIdx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  /* ------------------------------------------------------------------------
     FB Room Poster Interactive 4-Step Flow Inspector
     ------------------------------------------------------------------------ */
  function renderPosterStep(idx, { animate = true } = {}) {
    const list = POSTER_DETAILS[currentLang];
    activePosterStep = Math.max(0, Math.min(idx, list.length - 1));
    const item = list[activePosterStep];

    $$('[data-wf-step]').forEach((btn) => {
      const active = Number(btn.dataset.wfStep) === activePosterStep;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const label = $('#wf-detail-label');
    const text = $('#wf-detail-text');
    if (label) label.textContent = item.label;
    if (text) text.textContent = item.text;

    if (wfTracker) {
      if (animate) wfTracker.update();
      else wfTracker.snap();
    }
  }

  /* ------------------------------------------------------------------------
     Auto-synced GitHub Projects Renderer (Build-time JSON Feed)
     ------------------------------------------------------------------------ */
  function safeHttpUrl(raw) {
    if (typeof raw !== 'string' || !raw.trim()) return '';
    try {
      const u = new URL(raw.trim(), window.location.origin);
      return u.protocol === 'https:' || u.protocol === 'http:' ? u.toString() : '';
    } catch {
      return '';
    }
  }

  function renderSyncedProjects() {
    const wrap = $('#gh-more-wrap');
    const grid = $('#gh-more-grid');
    if (!wrap || !grid) return;

    grid.textContent = '';
    if (!Array.isArray(syncedProjects) || syncedProjects.length === 0) {
      wrap.hidden = true;
      return;
    }

    wrap.hidden = false;
    syncedProjects.forEach((proj) => {
      const card = document.createElement('article');
      card.className = 'tile tile-ivory gh-card';

      const top = document.createElement('div');
      top.className = 'gh-card-top';

      const imgUrl = safeHttpUrl(proj.image);
      if (imgUrl) {
        const media = document.createElement('div');
        media.className = 'gh-card-media';
        const img = document.createElement('img');
        img.src = imgUrl;
        img.alt = proj.title || proj.id || '';
        img.loading = 'lazy';
        img.decoding = 'async';
        img.addEventListener('error', () => media.remove(), { once: true });
        media.appendChild(img);
        top.appendChild(media);
      }

      const kindText = (proj.kind && (proj.kind[currentLang] || proj.kind.vi || proj.kind.en)) || t('work.more.defaultKind');
      const kindEl = document.createElement('span');
      kindEl.className = 'kind-label';
      kindEl.textContent = kindText;
      top.appendChild(kindEl);

      const h4 = document.createElement('h4');
      h4.textContent = proj.title || proj.id || '';
      top.appendChild(h4);

      const sumText = (proj.summary && (proj.summary[currentLang] || proj.summary.vi || proj.summary.en)) || '';
      if (sumText) {
        const sumEl = document.createElement('p');
        sumEl.className = 'project-summary';
        sumEl.textContent = sumText;
        top.appendChild(sumEl);
      }

      card.appendChild(top);

      const foot = document.createElement('div');
      foot.className = 'gh-card-foot';

      if (Array.isArray(proj.stack) && proj.stack.length) {
        const ul = document.createElement('ul');
        ul.className = 'stack-chips';
        ul.setAttribute('aria-label', t('work.ariaStack'));
        proj.stack.slice(0, 6).forEach((tech) => {
          const li = document.createElement('li');
          li.textContent = String(tech);
          ul.appendChild(li);
        });
        foot.appendChild(ul);
      }

      const links = document.createElement('div');
      links.className = 'project-links';

      const repoUrl = safeHttpUrl(proj.repoUrl);
      if (repoUrl) {
        const a = document.createElement('a');
        a.className = 'btn btn-secondary btn-sm';
        a.href = repoUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = t('work.viewSource');
        links.appendChild(a);
      }

      const demoUrl = safeHttpUrl(proj.demoUrl);
      if (demoUrl) {
        const aDemo = document.createElement('a');
        aDemo.className = 'btn btn-ghost btn-sm';
        aDemo.href = demoUrl;
        aDemo.target = '_blank';
        aDemo.rel = 'noopener noreferrer';
        aDemo.textContent = t('work.more.liveDemo');
        links.appendChild(aDemo);
      }

      const inquireBtn = document.createElement('button');
      inquireBtn.type = 'button';
      inquireBtn.className = 'text-action';
      inquireBtn.textContent = t('work.more.inquire');
      inquireBtn.addEventListener('click', () => {
        const svc = ['ecommerce', 'booking', 'automation', 'maintenance', 'other'].includes(proj.service)
          ? proj.service
          : 'other';
        const svcSel = $('#f-service');
        const pkgSel = $('#f-package');
        if (svcSel) svcSel.value = svc;
        if (pkgSel) {
          if (svc === 'booking') pkgSel.value = 'webapp';
          else if (svc === 'ecommerce') pkgSel.value = 'webapp';
          else if (svc === 'automation') pkgSel.value = 'automation_tool';
          else pkgSel.value = 'unsure';
        }
        applyRefNote('custom', proj.title || proj.id || '');
        updateBriefPreview();
        scrollToContactAndFocus();
      });
      links.appendChild(inquireBtn);

      foot.appendChild(links);
      card.appendChild(foot);
      grid.appendChild(card);
    });
  }

  async function loadSyncedProjects() {
    try {
      const res = await fetch('assets/projects-github.json', { cache: 'no-cache' });
      if (!res.ok) return;
      const data = await res.json();
      syncedProjects = Array.isArray(data?.projects) ? data.projects : [];
      renderSyncedProjects();
    } catch {
      /* gracefully remain hidden when feed unavailable */
    }
  }

  /* ------------------------------------------------------------------------
     Continuous rAF Scroll-Linked Parallax, Progress & Section Spy
     ------------------------------------------------------------------------ */
  let scrollRaf = 0;
  const navIds = ['work', 'services', 'packages', 'support', 'process', 'faq'];
  let currentNavId = '';

  function updateScrollEffects() {
    scrollRaf = 0;
    if (bodyScrollLocked) return;
    const y = window.scrollY || 0;
    const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.max(0, Math.min(1, y / docH));

    /* Scroll progress hairline */
    const bar = $('#scroll-progress');
    if (bar) bar.style.transform = `scaleX(${ratio.toFixed(4)})`;

    /* Header scrolled surface tone */
    const header = $('#site-header');
    if (header) header.classList.toggle('is-scrolled', y > 24);

    /* Scroll-linked parallax depth on Hero Stage + project screenshots (pure vertical = zero horizontal clip) */
    if (!isReducedMotion()) {
      const heroStage = $('#hero-parallax-media');
      if (heroStage) {
        const heroP = Math.max(0, Math.min(1, y / 760));
        const shiftY = heroP * 20;
        const scale = 1.0 + heroP * 0.025;
        heroStage.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }

      const vh = window.innerHeight || 800;
      $$('[data-parallax-card]').forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) return;
        const p = Math.max(0, Math.min(1, (vh - r.top) / Math.max(1, vh + r.height)));
        const slack = Math.max(0, el.offsetHeight - el.parentElement.clientHeight);
        const shift = -(p * slack);
        el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
      });
    }

    /* Process Rail fill bar linked to viewport scroll */
    const railWrap = $('#process-rail-wrap');
    const railFill = $('#process-line-fill');
    if (railWrap && railFill) {
      const r = railWrap.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.85;
      const end = vh * 0.28;
      const p = isReducedMotion() ? 1 : Math.max(0, Math.min(1, (start - r.top) / Math.max(1, start - end)));
      railFill.style.transform = `scaleX(${p.toFixed(4)})`;
      const nodes = $$('.process-track li', railWrap);
      nodes.forEach((li, idx) => {
        const thresh = nodes.length > 1 ? idx / (nodes.length - 1) : 0;
        li.classList.toggle('is-reached', p >= thresh - 0.06);
      });
    }

    /* Active section spy for spring nav pill */
    let matched = '';
    const probeY = y + Math.min(280, (window.innerHeight || 800) * 0.34);
    for (const id of navIds) {
      const sec = document.getElementById(id);
      if (!sec) continue;
      const top = sec.getBoundingClientRect().top + y;
      if (top <= probeY) matched = id;
    }
    if (y < 240) matched = '';
    if (matched !== currentNavId) {
      currentNavId = matched;
      $$('#site-nav a').forEach((a) => {
        a.classList.toggle('is-active', a.dataset.navId === currentNavId);
      });
      if (navTracker) navTracker.update();
    }
  }

  function requestScrollTick() {
    if (!scrollRaf) scrollRaf = requestAnimationFrame(updateScrollEffects);
  }

  /* ------------------------------------------------------------------------
     Fine-Pointer Subtle Spring Tilt & Specular Spotlight on Bento Tiles
     ------------------------------------------------------------------------ */
  function initTiltTiles() {
    $$('[data-tilt]').forEach((tile) => {
      const strength = Number(tile.dataset.tiltStrength || 1.4);
      const rx = createSpring(0, { response: 0.36, damping: 1.0 });
      const ry = createSpring(0, { response: 0.36, damping: 1.0 });
      let hovering = false;

      const task = {
        update(dt) {
          const doneX = rx.step(dt);
          const doneY = ry.step(dt);
          if (!hovering && Math.abs(rx.value) < 0.01 && Math.abs(ry.value) < 0.01 && doneX && doneY) {
            tile.style.transform = '';
            return true;
          }
          tile.style.transform = `perspective(950px) rotateX(${rx.value.toFixed(3)}deg) rotateY(${ry.value.toFixed(3)}deg)`;
          return doneX && doneY;
        },
      };

      tile.addEventListener('pointermove', (e) => {
        if (!isFinePointer() || isReducedMotion()) return;
        const r = tile.getBoundingClientRect();
        if (!r.width || !r.height) return;
        hovering = true;
        const nx = (e.clientX - r.left) / r.width;
        const ny = (e.clientY - r.top) / r.height;
        tile.style.setProperty('--spot-x', `${(nx * 100).toFixed(1)}%`);
        tile.style.setProperty('--spot-y', `${(ny * 100).toFixed(1)}%`);
        tile.style.setProperty('--spot-o', '1');
        rx.setTarget((0.5 - ny) * 2 * strength);
        ry.setTarget((nx - 0.5) * 2 * strength);
        scheduleSpring(task);
      }, { passive: true });

      tile.addEventListener('pointerleave', () => {
        hovering = false;
        tile.style.setProperty('--spot-o', '0');
        rx.setTarget(0);
        ry.setTarget(0);
        scheduleSpring(task);
      }, { passive: true });
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer (Dialog Focus Trap + Escape + iOS Scroll Lock)
     ------------------------------------------------------------------------ */
  function openDrawer(trigger) {
    const drawer = $('#mobile-drawer');
    const scrim = $('#drawer-scrim');
    const toggle = $('#menu-toggle');
    if (!drawer || !scrim || drawerOpen) return;

    drawerOpen = true;
    lastTriggerEl = trigger || toggle;
    window.clearTimeout(drawerCloseTimer);
    window.clearTimeout(drawerFocusTimer);

    setBodyScrollLocked(true);
    drawer.removeAttribute('inert');
    drawer.setAttribute('aria-hidden', 'false');
    scrim.setAttribute('aria-hidden', 'false');
    scrim.classList.add('is-open');
    drawer.classList.add('is-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');

    drawerFocusTimer = window.setTimeout(() => {
      if (!drawerOpen) return;
      const closeBtn = $('#drawer-close');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }, isReducedMotion() ? 10 : 310);
  }

  function closeDrawer({ restoreFocus = true, scrollTarget = null } = {}) {
    const drawer = $('#mobile-drawer');
    const scrim = $('#drawer-scrim');
    const toggle = $('#menu-toggle');
    if (!drawer || !scrim || !drawerOpen) return;

    drawerOpen = false;
    window.clearTimeout(drawerFocusTimer);
    window.clearTimeout(drawerCloseTimer);

    scrim.classList.remove('is-open');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('inert', '');
    scrim.setAttribute('aria-hidden', 'true');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');

    if (scrollTarget) {
      if (!lbOpen) setBodyScrollLocked(false, { restoreScroll: true });
      scrollTarget.scrollIntoView({ behavior: isReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      return;
    }

    drawerCloseTimer = window.setTimeout(() => {
      if (drawerOpen) return;
      if (!lbOpen) setBodyScrollLocked(false, { restoreScroll: true });
      if (restoreFocus && lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus({ preventScroll: true });
      }
    }, isReducedMotion() ? 10 : 300);
  }

  /* Swipe right on Mobile Drawer to dismiss smoothly */
  function initDrawerSwipe() {
    const drawer = $('#mobile-drawer');
    const scrim = $('#drawer-scrim');
    if (!drawer || !scrim) return;

    let tracking = false;
    let lockedAxis = '';
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let startTime = 0;

    drawer.addEventListener('touchstart', (e) => {
      if (!drawerOpen || e.touches.length !== 1) return;
      const touch = e.touches[0];
      tracking = true;
      lockedAxis = '';
      startX = touch.clientX;
      startY = touch.clientY;
      lastX = touch.clientX;
      startTime = performance.now();
    }, { passive: true });

    drawer.addEventListener('touchmove', (e) => {
      if (!tracking || !drawerOpen || e.touches.length !== 1) return;
      const touch = e.touches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;

      if (!lockedAxis) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (dx > 8 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          lockedAxis = 'x';
          drawer.style.transition = 'none';
          scrim.style.transition = 'none';
        } else {
          lockedAxis = 'y';
          return;
        }
      }

      if (lockedAxis !== 'x') return;
      e.preventDefault();
      const clampedDx = Math.max(0, dx);
      lastX = touch.clientX;
      const width = drawer.getBoundingClientRect().width || 320;
      const opacity = Math.max(0, 1 - clampedDx / width);
      drawer.style.transform = `translate3d(${clampedDx.toFixed(1)}px, 0, 0)`;
      scrim.style.opacity = opacity.toFixed(3);
    }, { passive: false });

    const finishSwipe = () => {
      if (!tracking) return;
      tracking = false;
      if (lockedAxis !== 'x') return;
      lockedAxis = '';

      const dx = Math.max(0, lastX - startX);
      const dt = Math.max(16, performance.now() - startTime);
      const velocity = (dx / dt) * 1000;

      drawer.style.transition = '';
      scrim.style.transition = '';
      drawer.style.transform = '';
      scrim.style.opacity = '';

      if (dx > 76 || velocity > 420) {
        closeDrawer({ restoreFocus: false });
      }
    };

    drawer.addEventListener('touchend', finishSwipe, { passive: true });
    drawer.addEventListener('touchcancel', finishSwipe, { passive: true });
  }

  /* Swipe left/right directly on Project main screenshots */
  function initProjectSwipe() {
    $$('.project-main-shot[data-lightbox-project]').forEach((shotBtn) => {
      const proj = shotBtn.dataset.lightboxProject;
      if (!GALLERIES[proj]) return;

      let startX = 0;
      let startY = 0;
      let tracking = false;

      shotBtn.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        tracking = true;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }, { passive: true });

      shotBtn.addEventListener('touchend', (e) => {
        if (!tracking || !e.changedTouches.length) return;
        tracking = false;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) {
          suppressShotClickUntil = Date.now() + 350;
          renderProjectShot(proj, activeProjectIndex[proj] + (dx < 0 ? 1 : -1));
        }
      }, { passive: true });

      shotBtn.addEventListener('touchcancel', () => { tracking = false; }, { passive: true });
    });
  }

  /* ------------------------------------------------------------------------
     Swipeable Elastic Lightbox (1:1 Drag + Velocity Projection + Rubber-band)
     ------------------------------------------------------------------------ */
  function renderLightboxContent() {
    const gallery = GALLERIES[lbProject];
    if (!gallery) return;
    const shot = gallery.images[lbIndex];
    const img = $('#lightbox-img');
    const caption = $('#lightbox-caption');
    const counter = $('#lightbox-counter');
    const dots = $('#lb-dots');

    if (img) {
      img.src = shot.src;
      img.alt = `${gallery.title} — ${shot[currentLang]}`;
    }
    if (caption) caption.textContent = `${gallery.title} — ${shot[currentLang]}`;
    if (counter) counter.textContent = `${lbIndex + 1} / ${gallery.images.length}`;

    if (dots) {
      dots.textContent = '';
      gallery.images.forEach((item, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `lb-dot${idx === lbIndex ? ' is-active' : ''}`;
        b.setAttribute('aria-label', `${idx + 1}. ${item[currentLang]}`);
        if (idx === lbIndex) b.setAttribute('aria-current', 'true');
        b.addEventListener('click', () => {
          lbIndex = idx;
          renderProjectShot(lbProject, lbIndex, { animate: false });
          snapLightboxImg();
          renderLightboxContent();
        });
        dots.appendChild(b);
      });
    }
  }

  const lbXSpring = createSpring(0, { response: 0.30, damping: 0.84 });
  const lbSpringTask = {
    update(dt) {
      const done = lbXSpring.step(dt);
      const img = $('#lightbox-img');
      if (img) img.style.transform = `translate3d(${lbXSpring.value.toFixed(2)}px, 0, 0)`;
      return done;
    },
  };

  function snapLightboxImg() {
    lbXSpring.snap(0);
    const img = $('#lightbox-img');
    if (img) img.style.transform = 'translate3d(0, 0, 0)';
  }

  function openLightbox(proj, idx, trigger) {
    const lb = $('#lightbox');
    if (!lb || !GALLERIES[proj]) return;

    window.clearTimeout(lbCloseTimer);
    window.clearTimeout(lbFocusTimer);
    lastTriggerEl = trigger || document.activeElement;
    lbProject = proj;
    lbIndex = ((idx % GALLERIES[proj].images.length) + GALLERIES[proj].images.length) % GALLERIES[proj].images.length;
    lbDidDrag = false;
    snapLightboxImg();
    renderLightboxContent();

    if (!lbOpen) {
      lbOpen = true;
      setBodyScrollLocked(true);
      lb.removeAttribute('inert');
      lb.setAttribute('aria-hidden', 'false');
      lb.classList.add('is-open');
      lbFocusTimer = window.setTimeout(() => {
        if (!lbOpen) return;
        const closeBtn = $('#lightbox-close');
        if (closeBtn) closeBtn.focus({ preventScroll: true });
      }, isReducedMotion() ? 10 : 230);
    }
  }

  function closeLightbox() {
    const lb = $('#lightbox');
    if (!lb || !lbOpen) return;
    lbOpen = false;
    window.clearTimeout(lbFocusTimer);
    window.clearTimeout(lbCloseTimer);
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    lb.setAttribute('inert', '');

    lbCloseTimer = window.setTimeout(() => {
      if (lbOpen) return;
      if (!drawerOpen) setBodyScrollLocked(false, { restoreScroll: true });
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus({ preventScroll: true });
      }
    }, isReducedMotion() ? 10 : 220);
  }

  function stepLightbox(delta) {
    const gallery = GALLERIES[lbProject];
    if (!gallery) return;
    const len = gallery.images.length;
    lbIndex = ((lbIndex + delta) % len + len) % len;
    renderProjectShot(lbProject, lbIndex, { animate: false });
    renderLightboxContent();
    if (!isReducedMotion()) {
      lbXSpring.snap(delta > 0 ? 44 : -44);
      lbXSpring.setTarget(0);
      scheduleSpring(lbSpringTask);
    } else {
      snapLightboxImg();
    }
  }

  function initLightboxSwipe() {
    const stage = $('#lightbox-stage');
    if (!stage) return;

    let dragging = false;
    let startX = 0;
    let lastX = 0;
    let history = [];

    stage.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      dragging = true;
      lbDidDrag = false;
      startX = e.clientX;
      lastX = e.clientX;
      history = [{ x: e.clientX, t: e.timeStamp }];
      stage.classList.add('is-dragging');
      try { stage.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    });

    stage.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 8) lbDidDrag = true;
      lastX = e.clientX;
      history.push({ x: e.clientX, t: e.timeStamp });
      if (history.length > 5) history.shift();

      const len = GALLERIES[lbProject].images.length;
      const atStart = lbIndex === 0 && dx > 0;
      const atEnd = lbIndex === len - 1 && dx < 0;
      const width = stage.getBoundingClientRect().width || 360;
      const visualX = (atStart || atEnd) ? rubberband(dx, width * 0.65) : dx;

      lbXSpring.snap(visualX);
      const img = $('#lightbox-img');
      if (img) img.style.transform = `translate3d(${visualX.toFixed(2)}px, 0, 0)`;
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove('is-dragging');

      const dx = lastX - startX;
      let vel = 0;
      if (history.length >= 2) {
        const first = history[0];
        const last = history[history.length - 1];
        const dt = (last.t - first.t) / 1000;
        if (dt > 0.005) vel = (last.x - first.x) / dt;
      }

      const projected = dx + projectMomentum(vel, 0.994) * 0.35;
      const len = GALLERIES[lbProject].images.length;

      if (projected < -68 && lbIndex < len - 1) {
        stepLightbox(1);
      } else if (projected > 68 && lbIndex > 0) {
        stepLightbox(-1);
      } else {
        lbXSpring.setTarget(0, vel * 0.25);
        scheduleSpring(lbSpringTask);
      }
    };

    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
  }

  /* ------------------------------------------------------------------------
     Brief Builder & Quick Copy Helpers
     ------------------------------------------------------------------------ */
  function buildBriefMessage() {
    const name = ($('#f-name')?.value || '').trim();
    const serviceSel = $('#f-service');
    const pkgSel = $('#f-package');
    const note = ($('#f-note')?.value || '').trim();

    const serviceText = serviceSel ? serviceSel.options[serviceSel.selectedIndex].textContent : '';
    const pkgText = pkgSel ? pkgSel.options[pkgSel.selectedIndex].textContent : '';

    if (currentLang === 'en') {
      const lines = [
        `Hello,${name ? ` I'm ${name}.` : ''}`,
        `I'm interested in: ${serviceText}`,
        `Project scope: ${pkgText}`,
      ];
      if (note) lines.push(`Details: ${note}`);
      return lines.join('\n');
    }

    const lines = [
      `Chào bạn,${name ? ` mình là ${name}.` : ''}`,
      `Hạng mục quan tâm: ${serviceText}`,
      `Phạm vi dự án: ${pkgText}`,
    ];
    if (note) lines.push(`Mô tả nhu cầu: ${note}`);
    return lines.join('\n');
  }

  function updateBriefPreview() {
    const pre = $('#brief-preview-text');
    const note = $('#f-note');
    const counter = $('#note-counter');
    if (pre) pre.textContent = buildBriefMessage();
    if (note && counter) {
      const len = Math.min(MAX_NOTE_LEN, note.value.length);
      counter.textContent = `${len} / ${MAX_NOTE_LEN}`;
    }
  }

  function highlightBriefForm() {
    const form = $('#brief-form');
    if (!form) return;
    form.classList.add('is-highlighted');
    window.clearTimeout(formHighlightTimer);
    formHighlightTimer = window.setTimeout(() => form.classList.remove('is-highlighted'), 1400);
  }

  function applyRefNote(refKey, customTitle = '') {
    const note = $('#f-note');
    if (!note || !refKey) return;
    const refMap = { hotel: 'form.refHotel', meal: 'form.refMeal', poster: 'form.refPoster' };
    let nextText = '';
    if (refKey === 'custom' && customTitle) {
      nextText = t('form.refCustom').replace('{title}', customTitle);
    } else if (refMap[refKey]) {
      nextText = t(refMap[refKey]);
    }
    if (!nextText) return;
    const currentVal = note.value.trim();
    if (!currentVal || currentVal === lastAutoNoteText) {
      note.value = nextText;
      lastAutoNoteRef = refKey;
      lastAutoNoteTitle = customTitle;
      lastAutoNoteText = nextText;
    }
  }

  function scrollToContactAndFocus() {
    const contact = $('#contact');
    if (contact) {
      contact.scrollIntoView({ behavior: isReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
    highlightBriefForm();
    showToast(t('toast.prefilled'));
    window.setTimeout(() => {
      const note = $('#f-note');
      if (note) note.focus({ preventScroll: true });
    }, isReducedMotion() ? 20 : 420);
  }

  /* ------------------------------------------------------------------------
     Dialog Focus Trap Utility
     ------------------------------------------------------------------------ */
  function trapTab(e, container) {
    if (e.key !== 'Tab') return;
    const focusables = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', container)
      .filter((el) => !el.hidden && el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function init() {
    /* Load persisted language */
    let saved = 'vi';
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === 'en' || raw === 'vi') saved = raw;
    } catch {
      /* ignore */
    }

    /* Setup spring sliding pill trackers */
    langTracker = createPillTracker(
      $('.lang-switch'),
      $('.lang-switch .seg-pill'),
      () => $('.lang-switch .seg-btn.is-active'),
      { axis: 'x', response: 0.30, damping: 0.85 }
    );

    stageTracker = createPillTracker(
      $('.stage-tabs'),
      $('.stage-tabs .seg-pill'),
      () => $('.stage-tabs .seg-btn.is-active'),
      { axis: 'x', response: 0.32, damping: 0.86 }
    );

    navTracker = createPillTracker(
      $('#site-nav'),
      $('#nav-morph-pill'),
      () => $('#site-nav a.is-active'),
      { axis: 'x', response: 0.34, damping: 0.90 }
    );

    wfTracker = createPillTracker(
      $('.wf-list-wrap'),
      $('#wf-spring-indicator'),
      () => $('.wf-step-btn.is-active'),
      { axis: 'y', response: 0.34, damping: 0.90 }
    );

    /* Apply initial language & sync pills */
    applyLang(saved, { persist: false });

    /* Language buttons */
    $$('.lang-switch .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.lang !== currentLang) applyLang(btn.dataset.lang);
      });
    });

    /* Hero stage tabs + WAI-ARIA arrow/home/end keyboard support */
    const stageTabBtns = $$('.stage-tabs .seg-btn');
    stageTabBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => renderStagePreview(btn.dataset.preview));
      btn.addEventListener('keydown', (e) => {
        let next = -1;
        if (e.key === 'ArrowRight') next = (idx + 1) % stageTabBtns.length;
        else if (e.key === 'ArrowLeft') next = (idx - 1 + stageTabBtns.length) % stageTabBtns.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = stageTabBtns.length - 1;
        if (next >= 0) {
          e.preventDefault();
          stageTabBtns[next].focus();
          renderStagePreview(stageTabBtns[next].dataset.preview);
        }
      });
    });

    /* Open lightbox from Hero stage */
    const openStageLb = (trigger) => {
      if (activePreviewKey === 'poster') return;
      openLightbox(activePreviewKey, 0, trigger);
    };
    $('#stage-open')?.addEventListener('click', (e) => openStageLb(e.currentTarget));
    $('#stage-zoom-btn')?.addEventListener('click', (e) => openStageLb(e.currentTarget));

    /* Project thumbnail switchers */
    $$('[data-switch-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderProjectShot(btn.dataset.switchProject, Number(btn.dataset.switchIndex));
      });
    });

    /* Project lightbox openers */
    $$('[data-lightbox-project]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        if (Date.now() < suppressShotClickUntil) return;
        openLightbox(btn.dataset.lightboxProject, Number(btn.dataset.lightboxIndex), e.currentTarget);
      });
    });

    /* FB Poster 4-step workflow selector */
    $$('[data-wf-step]').forEach((btn) => {
      btn.addEventListener('click', () => renderPosterStep(Number(btn.dataset.wfStep)));
    });

    /* Service & package quick selection with smart bi-directional sync */
    $$('[data-select-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const svc = btn.dataset.selectService;
        const ref = btn.dataset.inquireRef || '';
        const svcSel = $('#f-service');
        const pkgSel = $('#f-package');
        if (svcSel) svcSel.value = svc;
        if (pkgSel) {
          if (svc === 'booking') pkgSel.value = 'webapp';
          else if (svc === 'ecommerce' && pkgSel.value !== 'showcase') pkgSel.value = 'webapp';
          else if (svc === 'automation') pkgSel.value = 'automation_tool';
          else if (svc === 'maintenance') pkgSel.value = 'unsure';
        }
        if (ref) applyRefNote(ref);
        updateBriefPreview();
        scrollToContactAndFocus();
      });
    });

    $$('[data-select-package]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pkg = btn.dataset.selectPackage;
        const pkgSel = $('#f-package');
        const svcSel = $('#f-service');
        if (pkgSel) pkgSel.value = pkg;
        if (svcSel) {
          if (pkg === 'showcase') svcSel.value = 'ecommerce';
          else if (pkg === 'webapp' && svcSel.value !== 'booking') svcSel.value = 'ecommerce';
          else if (pkg === 'automation_tool') svcSel.value = 'automation';
        }
        updateBriefPreview();
        scrollToContactAndFocus();
      });
    });

    /* Accordion */
    $$('.acc-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.acc-item');
        if (!item) return;
        const willOpen = !item.classList.contains('is-open');
        item.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', String(willOpen));
      });
    });

    /* Contact copy chips */
    $$('.copy-chip').forEach((chip) => {
      let chipTimer = 0;
      chip.addEventListener('click', async () => {
        const val = chip.dataset.copyValue || '';
        const ok = await copyText(val);
        if (ok) {
          chip.classList.add('is-copied');
          showToast(t('toast.copiedValue').replace('{val}', val));
          window.clearTimeout(chipTimer);
          chipTimer = window.setTimeout(() => chip.classList.remove('is-copied'), 1800);
        } else {
          showToast(t('toast.copyFail'));
        }
      });
    });

    /* Brief builder events */
    ['#f-name', '#f-service', '#f-package', '#f-note'].forEach((id) => {
      const el = $(id);
      if (el) {
        el.addEventListener('input', updateBriefPreview);
        el.addEventListener('change', updateBriefPreview);
      }
    });

    const previewToggle = $('#preview-toggle');
    const previewBox = $('#brief-preview');
    previewToggle?.addEventListener('click', () => {
      const open = previewToggle.getAttribute('aria-expanded') !== 'true';
      previewToggle.setAttribute('aria-expanded', String(open));
      previewBox?.classList.toggle('is-open', open);
    });

    let copyBtnTimer = 0;
    $('#btn-copy')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      const label = $('#btn-copy-label');
      const ok = await copyText(buildBriefMessage());
      if (ok) {
        btn.classList.add('is-copied');
        if (label) label.textContent = t('form.copiedBtn');
        showToast(t('toast.copied'));
        window.clearTimeout(copyBtnTimer);
        copyBtnTimer = window.setTimeout(() => {
          btn.classList.remove('is-copied');
          if (label) label.textContent = t('form.copyOnly');
        }, 1800);
      } else {
        showToast(t('toast.copyFail'));
      }
    });

    $('#btn-zalo')?.addEventListener('click', async () => {
      const ok = await copyText(buildBriefMessage());
      showToast(ok ? t('toast.zalo') : t('toast.copyFail'));
      window.open(`https://zalo.me/${ZALO_PHONE}`, '_blank', 'noopener,noreferrer');
    });

    $('#btn-email')?.addEventListener('click', () => {
      const subject = currentLang === 'en' ? 'Project inquiry' : 'Trao đổi yêu cầu dự án';
      const url = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildBriefMessage())}`;
      window.location.href = url;
    });

    /* Mobile drawer */
    $('#menu-toggle')?.addEventListener('click', (e) => openDrawer(e.currentTarget));
    $('#drawer-close')?.addEventListener('click', () => closeDrawer());
    $('#drawer-scrim')?.addEventListener('click', () => closeDrawer());
    $$('[data-drawer-link]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href') || '';
        const target = href.startsWith('#') ? $(href) : null;
        if (target) {
          e.preventDefault();
          closeDrawer({ restoreFocus: false, scrollTarget: target });
        } else {
          closeDrawer({ restoreFocus: false });
        }
      });
    });

    /* Lightbox controls */
    $('#lightbox-close')?.addEventListener('click', closeLightbox);
    $('#lightbox-prev')?.addEventListener('click', () => stepLightbox(-1));
    $('#lightbox-next')?.addEventListener('click', () => stepLightbox(1));
    $('#lightbox')?.addEventListener('click', (e) => {
      if (lbDidDrag) {
        lbDidDrag = false;
        return;
      }
      if (e.target.id === 'lightbox') closeLightbox();
    });
    initLightboxSwipe();
    initDrawerSwipe();
    initProjectSwipe();

    /* Keyboard navigation & dialog traps */
    document.addEventListener('keydown', (e) => {
      if (lbOpen) {
        const lb = $('#lightbox');
        if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); }
        else if (lb) trapTab(e, lb);
        return;
      }
      if (drawerOpen) {
        const drawer = $('#mobile-drawer');
        if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); }
        else if (drawer) trapTab(e, drawer);
      }
    });

    /* Scroll & Resize listeners */
    window.addEventListener('scroll', requestScrollTick, { passive: true });
    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        langTracker?.snap();
        stageTracker?.snap();
        navTracker?.snap();
        wfTracker?.snap();
        requestScrollTick();
      }, 80);
    }, { passive: true });

    reducedMotionMQ.addEventListener?.('change', () => {
      if (isReducedMotion()) {
        const heroStage = $('#hero-parallax-media');
        if (heroStage) heroStage.style.transform = '';
        $$('[data-parallax-card]').forEach((el) => { el.style.transform = ''; });
        $$('[data-tilt]').forEach((tEl) => { tEl.style.transform = ''; });
      }
      requestScrollTick();
    });

    initTiltTiles();
    loadSyncedProjects();
    requestScrollTick();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        langTracker?.snap();
        stageTracker?.snap();
        navTracker?.snap();
        wfTracker?.snap();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
