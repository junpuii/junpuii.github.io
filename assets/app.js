(() => {
  'use strict';

  const STORAGE_KEY = 'junpuii_lang';
  const ZALO_PHONE = '0943786864';
  const CONTACT_EMAIL = 'junbui1809@gmail.com';
  const MAX_NOTE_LEN = 600;
  const AUTO_CYCLE_MS = 5500;

  const reducedMotionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerMQ = window.matchMedia('(hover: hover) and (pointer: fine)');

  const isReducedMotion = () => reducedMotionMQ.matches;
  const isFinePointer = () => finePointerMQ.matches;

  /* ------------------------------------------------------------------------
     Spring Solver (interruptible, velocity-preserving, auto-sleeps at rest)
     ------------------------------------------------------------------------ */
  function createSpring(initial, { response = 0.32, damping = 0.90 } = {}) {
    let value = initial;
    let target = initial;
    let velocity = 0;

    return {
      get value() { return value; },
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
        const accel = -k * (value - target) - c * velocity;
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

  const activeSprings = new Set();
  let springRaf = 0;
  let lastSpringTs = 0;

  function tickSprings(ts) {
    const dt = lastSpringTs ? (ts - lastSpringTs) / 1000 : 1 / 60;
    lastSpringTs = ts;
    for (const task of Array.from(activeSprings)) {
      if (task.update(dt)) activeSprings.delete(task);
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

  function projectMomentum(vel, decel = 0.994) {
    return (vel / 1000) * decel / (1 - decel);
  }

  function rubberband(overshoot, dim, c = 0.55) {
    return (overshoot * dim * c) / (dim + c * Math.abs(overshoot));
  }

  /* ------------------------------------------------------------------------
     Real Project Data & Complete Bilingual Dictionary
     ------------------------------------------------------------------------ */
  const GALLERIES = {
    hotel: {
      title: 'Grand Hotel Booking',
      images: [
        { src: 'assets/images/hotel-home.webp', vi: 'Trang chủ & tìm phòng trống', en: 'Home page & room search' },
        { src: 'assets/images/hotel-rooms.webp', vi: 'Danh mục 28 phòng & bộ lọc tìm kiếm', en: '28-room catalog & search filters' },
        { src: 'assets/images/hotel-detail.webp', vi: 'Chi tiết phòng & kiểm tra phòng trống', en: 'Room details & live availability' },
        { src: 'assets/images/hotel-booking.webp', vi: 'Biểu mẫu đặt phòng & tính tổng tiền', en: 'Booking form & price breakdown' },
        { src: 'assets/images/hotel-lookup.webp', vi: 'Tra cứu & quản lý mã đặt phòng', en: 'Booking lookup & status check' },
        { src: 'assets/images/hotel-login.webp', vi: 'Trang đăng nhập & đăng ký tài khoản', en: 'Sign-in & account registration' },
      ],
    },
    meal: {
      title: '9MEAL9LIFE',
      images: [
        { src: 'assets/images/meal-home.webp', vi: 'Trang chủ cửa hàng 9MEAL9LIFE', en: '9MEAL9LIFE store home page' },
        { src: 'assets/images/meal-products.webp', vi: 'Cửa hàng 157 sản phẩm & bộ lọc', en: '157-product catalog & filters' },
        { src: 'assets/images/meal-fridge.webp', vi: 'Tủ lạnh thông minh gợi ý món ăn', en: 'Smart fridge meal suggestions' },
        { src: 'assets/images/meal-blog.webp', vi: 'Cẩm nang công thức & thêm nhanh vào giỏ', en: 'Recipe guide with quick cart add' },
        { src: 'assets/images/meal-login.webp', vi: 'Trang đăng nhập tài khoản', en: 'Account sign-in' },
      ],
    },
  };

  const POSTER_DETAILS = {
    vi: [
      {
        label: 'Bước 01 — Tiếp nhận yêu cầu',
        text: 'Người vận hành gửi bộ ảnh phòng và thông tin cơ bản qua Telegram Bot. Công cụ chỉ nhận lệnh từ đúng tài khoản được cấp phép và chờ duyệt trước khi đăng.',
      },
      {
        label: 'Bước 02 — Gemini AI soạn nội dung song ngữ',
        text: 'Trí tuệ nhân tạo Gemini tự động biên tập hai phiên bản: tiếng Việt cho nhóm trong nước và tiếng Anh cho Marketplace theo đúng cấu trúc đã cài đặt.',
      },
      {
        label: 'Bước 03 — Chuẩn hóa ảnh & dọn tệp tạm',
        text: 'Tự động gỡ thông tin thừa, chuẩn hóa ảnh trước khi tải lên (bằng thư viện Pillow) và xóa sạch tệp tạm sau mỗi lượt chạy để máy tính không bị đầy bộ nhớ.',
      },
      {
        label: 'Bước 04 — Đăng bài tự động qua Playwright',
        text: 'Mở trình duyệt Chrome riêng đã đăng nhập sẵn (qua Playwright) để đăng tin lên các nhóm đã ghim và Facebook Marketplace theo danh sách quản lý từng khu vực.',
      },
    ],
    en: [
      {
        label: 'Step 01 — Receive request via Telegram',
        text: 'The operator sends room photos and basic notes through the Telegram Bot. Only authorized user IDs can trigger actions, and posts wait for approval before publishing.',
      },
      {
        label: 'Step 02 — Bilingual drafting with Gemini AI',
        text: 'Gemini prepares two ready-to-post versions: Vietnamese for local groups and English for Marketplace, following your formatting guidelines.',
      },
      {
        label: 'Step 03 — Image prep & automatic cleanup',
        text: 'Removes unnecessary metadata, prepares photos for upload with Pillow, and clears temporary files after each run so storage stays clean.',
      },
      {
        label: 'Step 04 — Publish via Playwright Chrome',
        text: 'Uses a dedicated signed-in Chrome profile automated by Playwright to publish into pinned groups and Facebook Marketplace organized by area.',
      },
    ],
  };

  const I18N = {
    vi: {
      'meta.title': 'Jun Bùi — Phát triển Website & Công cụ Tự động hóa',
      'meta.description': 'Jun Bùi — Building web products and automation tools. Thiết kế website bán hàng, đặt phòng, hệ thống quản lý và công cụ tự động hóa tích hợp AI theo nhu cầu thực tế.',
      'nav.skip': 'Bỏ qua đến nội dung chính',
      'nav.ariaMain': 'Điều hướng chính',
      'nav.ariaLang': 'Chọn ngôn ngữ',
      'nav.ariaMenuOpen': 'Mở menu điều hướng',
      'nav.ariaMenuClose': 'Đóng menu',
      'nav.ariaMobile': 'Menu di động',
      'nav.work': 'Dự án',
      'nav.services': 'Dịch vụ',
      'nav.packages': 'Các gói',
      'nav.support': 'Cam kết',
      'nav.process': 'Quy trình',
      'nav.faq': 'Hỏi đáp',
      'nav.contact': 'Liên hệ',
      'nav.cta': 'Liên hệ',
      'hero.status': 'Nhận dự án tại TP.\u00a0HCM & từ xa',
      'hero.title': 'Website và công\u00a0cụ tự\u00a0động\u00a0hóa được thiết\u00a0kế để vận\u00a0hành thật.',
      'hero.lead': 'Mình xây dựng website bán hàng, đặt phòng, hệ thống quản lý và công\u00a0cụ tự\u00a0động\u00a0hóa tích hợp AI — dễ sử dụng, rõ ràng chi phí và hỗ trợ sau bàn\u00a0giao.',
      'hero.bio': 'Building web products and automation tools.',
      'hero.ctaPrimary': 'Trao đổi dự án',
      'hero.ctaSecondary': 'Xem dự án',
      'hero.ariaPreview': 'Xem trước dự án',
      'hero.ariaZoom': 'Phóng to ảnh xem trước',
      'hero.zoomHint': 'Phóng to',
      'hero.previewHotelDesc': 'Đặt phòng, tra cứu đơn & quản trị khách\u00a0sạn',
      'hero.previewMealDesc': 'Cửa hàng thực phẩm & trợ lý Bếp Trưởng AI',
      'hero.previewPosterDesc': 'Bot Telegram, Gemini AI & Playwright Chrome',
      'hero.previewPosterHeadline': 'FB Room Poster — Tự\u00a0động\u00a0hóa qua Telegram',
      'hero.countPhotos': '{n} ảnh',
      'hero.countFlow': '4 bước',
      'stage.poster.n1': 'Telegram Bot',
      'stage.poster.d1': 'Nhận ảnh & duyệt bài từ xa',
      'stage.poster.n2': 'Gemini AI',
      'stage.poster.d2': 'Soạn song ngữ Việt – Anh',
      'stage.poster.n3': 'Chuẩn hóa ảnh',
      'stage.poster.d3': 'Gỡ thông tin thừa & dọn tệp tạm',
      'stage.poster.n4': 'Playwright Chrome',
      'stage.poster.d4': 'Đăng nhóm & Marketplace',
      'stage.poster.cta': 'Xem chi tiết quy trình',
      'cred.roleLabel': 'Chuyên môn',
      'cred.roleVal': 'Phát triển web & tự\u00a0động\u00a0hóa',
      'cred.expLabel': 'Kinh nghiệm',
      'cred.expVal': 'Vận hành căn hộ dịch\u00a0vụ & bất\u00a0động\u00a0sản',
      'cred.stackLabel': 'Công nghệ',
      'work.title': 'Dự án thực tế',
      'work.subtitle': 'Chọn ảnh thu nhỏ để xem từng màn hình, hoặc nhấn trực tiếp vào ảnh lớn để phóng to.',
      'work.viewSource': 'Xem mã nguồn',
      'work.hotel.kind': 'Website đặt phòng & quản lý khách\u00a0sạn',
      'work.hotel.ariaZoom': 'Phóng to ảnh Grand Hotel Booking',
      'work.hotel.ariaThumbs': 'Chọn ảnh Grand Hotel Booking',
      'work.hotel.cap0': 'Trang chủ & tìm phòng trống',
      'work.hotel.summary': 'Hệ thống đặt phòng trực tuyến giúp khách dễ tìm phòng, đặt và tra cứu đơn; nhân viên quản lý tập trung trên trang quản trị có phân quyền rõ ràng.',
      'work.hotel.f1': 'Danh mục 28 phòng mẫu thuộc 7 hạng phòng, lọc theo giá, tiện nghi và tình trạng còn trống',
      'work.hotel.f2': 'Đặt phòng trực tuyến tự động tính tổng tiền, thuế, phí dịch\u00a0vụ và cấp mã xác nhận đơn',
      'work.hotel.f3': 'Trang quản trị phân quyền Quản trị viên và Lễ tân để quản lý phòng, đơn đặt và thống kê',
      'work.hotel.f4': 'Bảo vệ dữ liệu và tài khoản (chống gửi biểu mẫu giả mạo, truy vấn an toàn, giới hạn truy cập bất thường)',
      'work.hotel.inquire': 'Tư vấn web tương tự',
      'work.meal.kind': 'Website bán hàng & trợ lý AI',
      'work.meal.ariaZoom': 'Phóng to ảnh 9MEAL9LIFE',
      'work.meal.ariaThumbs': 'Chọn ảnh 9MEAL9LIFE',
      'work.meal.cap0': 'Trang chủ cửa hàng 9MEAL9LIFE',
      'work.meal.summary': 'Cửa hàng thực phẩm tươi sạch tích hợp trợ lý AI gợi ý món ăn theo nguyên liệu sẵn có, kèm trang quản trị sản phẩm và đơn hàng đầy đủ.',
      'work.meal.f1': 'Danh mục 157 sản phẩm qua 8 nhóm, tìm kiếm nhanh, giỏ hàng, danh sách yêu thích và mã giảm giá',
      'work.meal.f2': 'Tủ lạnh thông minh gợi ý mâm cơm phù hợp và chỉ rõ những nguyên liệu còn thiếu để mua thêm',
      'work.meal.f3': 'Cẩm nang công thức cho phép thêm trọn bộ nguyên liệu món ăn vào giỏ hàng chỉ bằng một lần bấm',
      'work.meal.f4': 'Quản trị sản phẩm, đơn hàng, khách hàng, bài viết, phản hồi và lịch sử gợi ý của trợ lý AI',
      'work.meal.inquire': 'Tư vấn web tương tự',
      'work.poster.kind': 'Công\u00a0cụ tự\u00a0động\u00a0hóa nội bộ',
      'work.poster.summary': 'Công\u00a0cụ tự\u00a0động\u00a0hóa đăng tin cho thuê phòng và căn hộ lên Facebook Groups cùng Marketplace, điều khiển trực tiếp qua Telegram Bot.',
      'work.poster.flowTitle': 'Luồng vận hành thực tế',
      'work.poster.privateBadge': 'Mã nguồn riêng tư',
      'work.poster.s1Title': 'Gửi ảnh & thông tin qua Telegram',
      'work.poster.s1Desc': 'Chỉ tài khoản được cấp quyền mới điều khiển và duyệt bài từ xa.',
      'work.poster.s2Title': 'Gemini AI viết lại nội dung',
      'work.poster.s2Desc': 'Sinh song song bản tiếng Việt và tiếng Anh theo quy tắc riêng.',
      'work.poster.s3Title': 'Chuẩn hóa hình ảnh tự động',
      'work.poster.s3Desc': 'Gỡ thông tin thừa, tối ưu ảnh trước khi đăng và xóa sạch tệp tạm sau mỗi lượt chạy.',
      'work.poster.s4Title': 'Đăng nhóm & Marketplace',
      'work.poster.s4Desc': 'Đăng vào các nhóm mục tiêu qua trình duyệt Chrome cấu hình riêng.',
      'work.poster.demoNote': 'Video demo gửi riêng khi trao đổi.',
      'work.poster.f1': 'Điều khiển hoàn toàn qua Telegram, chọn nhóm và duyệt bài trước khi đăng',
      'work.poster.f2': 'Quét và quản lý danh sách nhóm đã tham gia theo từng khu\u00a0vực',
      'work.poster.f3': 'Tạo song song bài tiếng Việt cho nhóm nội địa và tiếng Anh cho Marketplace',
      'work.poster.f4': 'Kèm tệp khởi chạy nhanh trên Windows, dễ dùng với người không chuyên kỹ thuật',
      'work.poster.requestDemo': 'Yêu cầu xem demo',
      'services.title': 'Dịch vụ cung cấp',
      'services.subtitle': 'Nhấn từng hạng mục để xem chi tiết phạm vi triển khai.',
      'services.choose': 'Trao đổi hạng mục này',
      'services.s1.title': 'Website kinh doanh & bán hàng',
      'services.s1.desc': 'Cửa hàng trực tuyến, landing page và hệ thống quản lý đơn hàng rõ ràng.',
      'services.s1.i1': 'Landing page quảng cáo hoặc giới thiệu dịch\u00a0vụ',
      'services.s1.i2': 'Website cửa hàng có lọc sản phẩm, giỏ hàng và đặt hàng',
      'services.s1.i3': 'Mã giảm giá, theo dõi đơn và quản lý khách hàng',
      'services.s1.i4': 'Trang quản trị để tự cập nhật nội dung, giá và hình ảnh',
      'services.s2.title': 'Website đặt phòng & quản lý nội bộ',
      'services.s2.desc': 'Dành cho khách sạn, căn hộ dịch\u00a0vụ, phòng trọ mini, spa hoặc đội ngũ cần bảng điều khiển theo dõi riêng.',
      'services.s2.i1': 'Trang xem phòng/dịch\u00a0vụ, lọc theo tiêu chí và giá',
      'services.s2.i2': 'Đặt lịch, giữ phòng và tra cứu trạng thái đơn',
      'services.s2.i3': 'Phân quyền nhiều vai trò (quản trị viên, nhân viên)',
      'services.s2.i4': 'Bảng thống kê tổng quan phục vụ vận hành hàng ngày',
      'services.s3.title': 'Công\u00a0cụ tự\u00a0động\u00a0hóa & tích hợp AI',
      'services.s3.desc': 'Giảm thao tác lặp lại mỗi ngày bằng công\u00a0cụ viết riêng cho quy trình của bạn.',
      'services.s3.i1': 'Bot Telegram điều khiển tác vụ và gửi thông báo',
      'services.s3.i2': 'Công\u00a0cụ đăng bài, chuẩn hóa ảnh và tổng hợp dữ liệu',
      'services.s3.i3': 'Tích hợp AI (Gemini / Groq) hỗ trợ soạn nội dung hoặc hỏi đáp',
      'services.s3.i4': 'Đóng gói tệp khởi chạy tiện lợi trên Windows',
      'services.s4.title': 'Nâng cấp, sửa lỗi & tối ưu web có sẵn',
      'services.s4.desc': 'Hỗ trợ website PHP/MySQL, React hoặc JavaScript cần sửa lỗi hoặc mở rộng tính năng.',
      'services.s4.i1': 'Sửa lỗi chức năng, cơ sở dữ liệu và lỗi hiển thị',
      'services.s4.i2': 'Chỉnh giao diện tương thích mượt trên điện thoại',
      'services.s4.i3': 'Tối ưu tốc độ tải trang và dung lượng hình ảnh',
      'services.s4.i4': 'Rà soát bảo mật cơ bản (chống chèn mã dữ liệu, giả mạo yêu\u00a0cầu, sai phân quyền)',
      'packages.title': 'Các gói dịch\u00a0vụ',
      'packages.subtitle': 'Chi phí được báo rõ theo phạm vi thực tế trước khi bắt đầu — không phát sinh ngoài thỏa thuận.',
      'packages.popular': 'Phổ biến',
      'packages.cta': 'Nhận báo giá gói này',
      'packages.p1.name': 'Cơ bản',
      'packages.p1.fit': 'Trang giới thiệu cá nhân, landing page hoặc cửa\u00a0hàng\u00a0nhỏ.',
      'packages.p1.f1': 'Giao diện gọn đẹp, hiển thị tốt trên điện thoại',
      'packages.p1.f2': 'Thông tin dịch\u00a0vụ, thư viện ảnh và nút Zalo/Email',
      'packages.p1.f3': 'Tối ưu tốc độ tải và hiển thị đẹp khi chia sẻ mạng xã hội',
      'packages.p1.f4': 'Hỗ trợ đưa website lên mạng và hướng dẫn chỉnh cơ bản',
      'packages.p2.name': 'Tiêu chuẩn',
      'packages.p2.fit': 'Website bán hàng, đặt phòng hoặc dịch\u00a0vụ có trang\u00a0quản\u00a0trị.',
      'packages.p2.f1': 'Giao diện khách hàng, tìm kiếm, lọc và đặt hàng/đặt phòng',
      'packages.p2.f2': 'Trang quản trị tự cập nhật sản phẩm, phòng, giá và đơn',
      'packages.p2.f3': 'Phân quyền người dùng và bảo vệ biểu mẫu, dữ liệu cơ bản',
      'packages.p2.f4': 'Bàn giao mã nguồn, cơ sở dữ liệu và hướng dẫn vận hành',
      'packages.p3.name': 'Theo yêu cầu',
      'packages.p3.fit': 'Công\u00a0cụ tự\u00a0động\u00a0hóa, tích hợp AI hoặc hệ thống quản\u00a0lý\u00a0riêng.',
      'packages.p3.f1': 'Khảo sát công việc hiện tại và thiết kế cách tự\u00a0động\u00a0hóa phù hợp',
      'packages.p3.f2': 'Bot Telegram, tự\u00a0động\u00a0hóa trình duyệt hoặc xử lý dữ liệu',
      'packages.p3.f3': 'Kết nối dịch\u00a0vụ bên thứ ba (AI, gửi email, thanh toán)',
      'packages.p3.f4': 'Cài đặt, hướng dẫn chạy thực tế và hỗ trợ tinh chỉnh',
      'support.title': 'Cam\u00a0kết & hỗ trợ sau bàn\u00a0giao',
      'support.subtitle': 'Không chỉ giao mã nguồn — điều quan trọng là bạn sử dụng ổn định và yên tâm về lâu dài.',
      'support.c1.title': 'Tư vấn đúng mục tiêu',
      'support.c1.desc': 'Đề xuất đúng phần cần thiết, tránh tốn chi phí cho những tính năng bạn không dùng đến.',
      'support.c2.title': 'Hiển thị tốt trên mọi thiết bị',
      'support.c2.desc': 'Kiểm tra trên nhiều kích thước điện thoại và máy tính để khách thao tác dễ dàng.',
      'support.c3.title': 'Hỗ trợ tên miền & hosting',
      'support.c3.desc': 'Hướng dẫn đăng ký tên miền, hosting đứng tên bạn và đưa website lên mạng.',
      'support.c4.title': 'Bàn giao mã nguồn & cơ sở dữ liệu',
      'support.c4.desc': 'Chuyển giao đầy đủ mã nguồn, cơ sở dữ liệu và tài khoản quản trị rõ ràng.',
      'support.c5.title': 'Hướng dẫn & hỗ trợ sau bàn giao',
      'support.c5.desc': 'Hướng dẫn tự quản lý nội dung, đơn hàng và hỗ trợ kỹ thuật theo thỏa thuận dự án.',
      'support.c6.title': 'Minh bạch phạm vi & bảo mật',
      'support.c6.desc': 'Chốt rõ tính năng, tiến độ và chi phí trước khi làm; giữ kín thông tin và dữ liệu.',
      'process.title': 'Quy trình làm\u00a0việc',
      'process.subtitle': 'Rõ từng mốc để bạn chủ động theo dõi và góp ý trước khi nghiệm thu.',
      'process.s1.title': 'Trao đổi yêu cầu',
      'process.s1.desc': 'Làm rõ mục tiêu, mẫu tham khảo và danh sách tính năng.',
      'process.s2.title': 'Chốt phạm vi & chi phí',
      'process.s2.desc': 'Thống nhất hạng mục, tiến độ, báo giá và đặt cọc.',
      'process.s3.title': 'Dựng bản demo',
      'process.s3.desc': 'Triển khai giao diện và luồng chính để góp ý sớm.',
      'process.s4.title': 'Hoàn thiện & kiểm thử',
      'process.s4.desc': 'Chỉnh sửa theo phản hồi, kiểm thử trên điện thoại và máy tính trước khi bàn giao.',
      'process.s5.title': 'Bàn giao & hỗ trợ',
      'process.s5.desc': 'Triển khai website lên mạng, chuyển giao mã nguồn và hướng dẫn sử dụng.',
      'faq.title': 'Câu hỏi thường gặp',
      'faq.subtitle': 'Những điều khách hàng thường hỏi trước khi bắt đầu dự án website hoặc công\u00a0cụ tự\u00a0động\u00a0hóa.',
      'faq.q1.q': 'Chưa có tên miền và hosting thì làm thế nào?',
      'faq.q1.a': 'Không vấn đề gì. Mình tư vấn gói tên miền và hosting phù hợp (để bạn đứng tên sở hữu trực tiếp), rồi hỗ trợ cài đặt và trỏ web lên hoạt động hoàn chỉnh.',
      'faq.q2.q': 'Chi phí và hình thức thanh toán ra sao?',
      'faq.q2.a': 'Mỗi dự án được báo giá riêng dựa trên số lượng trang và tính năng thực tế. Quy trình chuẩn là cọc một phần theo thỏa thuận để bắt đầu, xem demo ổn định rồi mới thanh toán phần còn lại khi bàn giao.',
      'faq.q3.q': 'Thời gian hoàn thiện mất khoảng bao lâu?',
      'faq.q3.a': 'Tùy độ phức tạp: landing page thường hoàn thiện nhanh hơn website bán hàng, hệ thống đặt phòng có trang quản trị hoặc công\u00a0cụ tự\u00a0động\u00a0hóa. Thời gian cụ thể luôn được thống nhất trước khi bắt đầu.',
      'faq.q4.q': 'Sau này muốn mở rộng thêm tính năng có được không?',
      'faq.q4.a': 'Được. Mã nguồn viết rõ ràng để dễ mở rộng. Nếu yêu cầu ngoài danh sách đã chốt ban đầu, mình báo trước chi phí và thời gian làm thêm để bạn quyết định.',
      'faq.q5.q': 'Tôi không rành kỹ thuật thì có tự quản lý được không?',
      'faq.q5.a': 'Với web có trang quản trị, bạn tự thêm/sửa sản phẩm, phòng, giá và xem đơn hàng ngay trên giao diện tiếng Việt. Bàn giao luôn kèm hướng dẫn sử dụng chi tiết.',
      'faq.q6.q': 'Sau khi bàn giao có được hỗ trợ sửa lỗi không?',
      'faq.q6.a': 'Có. Thời gian bảo hành lỗi kỹ thuật và phạm vi hỗ trợ sau bàn giao được thống nhất rõ ngay khi chốt dự án, để bạn yên tâm khi đưa vào vận hành.',
      'contact.title': 'Bắt đầu trao đổi dự án',
      'contact.lead': 'Nhắn trực tiếp qua Zalo, Email, Facebook hoặc tạo nhanh tin nhắn ở bên cạnh.',
      'contact.zaloLabel': 'Zalo / Điện thoại',
      'contact.locationLabel': 'Địa điểm',
      'contact.locationVal': 'TP.\u00a0Hồ\u00a0Chí\u00a0Minh, Việt Nam',
      'contact.copyPhone': 'Sao chép số điện thoại',
      'contact.copyEmail': 'Sao chép email',
      'form.title': 'Gửi yêu\u00a0cầu dự án',
      'form.nameLabel': 'Họ tên của bạn',
      'form.namePlaceholder': 'Ví dụ: Minh / Lan',
      'form.serviceLabel': 'Dịch\u00a0vụ bạn cần',
      'form.optEcommerce': 'Website kinh doanh & bán hàng',
      'form.optBooking': 'Website đặt phòng & quản lý nội bộ',
      'form.optAutomation': 'Công cụ tự động hóa & tích hợp AI',
      'form.optMaintenance': 'Nâng cấp, sửa lỗi & tối ưu web có sẵn',
      'form.optOther': 'Nhu cầu khác',
      'form.packageLabel': 'Gói dịch\u00a0vụ',
      'form.pkgUnsure': 'Cần tư vấn chọn gói phù hợp',
      'form.pkgBasic': 'Cơ bản',
      'form.pkgStandard': 'Tiêu chuẩn',
      'form.pkgCustom': 'Theo yêu cầu',
      'form.noteLabel': 'Mô tả nhu cầu',
      'form.notePlaceholder': 'Ngành nghề, tính năng mong muốn hoặc đường dẫn tham khảo...',
      'form.previewToggle': 'Xem trước nội dung tin nhắn',
      'form.sendZalo': 'Sao chép & mở Zalo',
      'form.sendEmail': 'Gửi qua Email',
      'form.copyOnly': 'Sao chép',
      'form.copiedBtn': 'Đã sao chép',
      'form.hint': 'Nội dung được tạo ngay trên trình duyệt, không lưu lên máy\u00a0chủ trung\u00a0gian.',
      'footer.top': 'Về đầu trang',
      'lightbox.close': 'Đóng',
      'lightbox.prev': 'Ảnh trước',
      'lightbox.next': 'Ảnh tiếp',
      'lightbox.ariaDots': 'Chọn ảnh',
      'toast.copied': 'Đã sao chép nội dung tin nhắn.',
      'toast.copiedValue': 'Đã sao chép {val}.',
      'toast.zalo': 'Đã sao chép — dán vào Zalo vừa mở để gửi.',
      'toast.copyFail': 'Không thể tự sao chép. Vui lòng gửi qua Email hoặc Zalo 0943786864.',
    },
    en: {
      'meta.title': 'Jun Bùi — Web & Automation Developer',
      'meta.description': 'Jun Bùi — Building web products and automation tools. Custom e-commerce stores, booking websites, internal dashboards, and AI automation tools.',
      'nav.skip': 'Skip to main content',
      'nav.ariaMain': 'Primary navigation',
      'nav.ariaLang': 'Language selector',
      'nav.ariaMenuOpen': 'Open navigation menu',
      'nav.ariaMenuClose': 'Close menu',
      'nav.ariaMobile': 'Mobile menu',
      'nav.work': 'Projects',
      'nav.services': 'Services',
      'nav.packages': 'Tiers',
      'nav.support': 'Commitments',
      'nav.process': 'Process',
      'nav.faq': 'FAQ',
      'nav.contact': 'Contact',
      'nav.cta': 'Contact',
      'hero.status': 'Available in HCMC & remote',
      'hero.title': 'Websites and automation tools built to run real operations.',
      'hero.lead': 'I build online stores, booking platforms, internal dashboards, and AI-assisted automation tools — easy to manage, clearly scoped, and supported after launch.',
      'hero.bio': 'Building web products and automation tools.',
      'hero.ctaPrimary': 'Discuss a project',
      'hero.ctaSecondary': 'View projects',
      'hero.ariaPreview': 'Project preview',
      'hero.ariaZoom': 'Enlarge preview screenshot',
      'hero.zoomHint': 'Enlarge',
      'hero.previewHotelDesc': 'Online booking, lookup & staff console',
      'hero.previewMealDesc': 'Food store with smart fridge & AI chef',
      'hero.previewPosterDesc': 'Telegram bot, Gemini AI & Playwright',
      'hero.previewPosterHeadline': 'FB Room Poster — Telegram Automation Flow',
      'hero.countPhotos': '{n} shots',
      'hero.countFlow': '4 steps',
      'stage.poster.n1': 'Telegram Bot',
      'stage.poster.d1': 'Upload photos & approve remotely',
      'stage.poster.n2': 'Gemini AI',
      'stage.poster.d2': 'Drafts VI & EN listings',
      'stage.poster.n3': 'Image Prep',
      'stage.poster.d3': 'Clean metadata & temp files',
      'stage.poster.n4': 'Playwright Chrome',
      'stage.poster.d4': 'Groups & Marketplace posting',
      'stage.poster.cta': 'Inspect workflow details',
      'cred.roleLabel': 'Focus',
      'cred.roleVal': 'Web & Automation Developer',
      'cred.expLabel': 'Background',
      'cred.expVal': 'Serviced apartments & rental operations',
      'cred.stackLabel': 'Stack',
      'work.title': 'Selected projects',
      'work.subtitle': 'Switch screens with thumbnails below, or click the main shot to enlarge.',
      'work.viewSource': 'View source',
      'work.hotel.kind': 'Hotel booking & management website',
      'work.hotel.ariaZoom': 'Enlarge Grand Hotel Booking screenshot',
      'work.hotel.ariaThumbs': 'Choose Grand Hotel Booking screenshot',
      'work.hotel.cap0': 'Home page & room search',
      'work.hotel.summary': 'An online booking system helping guests search, book, and check reservations effortlessly, paired with a role-based staff console for daily operations.',
      'work.hotel.f1': '28 sample rooms across 7 categories with price, amenity, and live availability filters',
      'work.hotel.f2': 'Online booking automatically calculates totals, taxes, service fees, and confirmation codes',
      'work.hotel.f3': 'Admin and Receptionist roles for managing rooms, reservations, and overview metrics',
      'work.hotel.f4': 'Baseline security for forms, data, and accounts (access control, request throttling, safe database queries)',
      'work.hotel.inquire': 'Ask about a similar site',
      'work.meal.kind': 'E-commerce store & AI assistant',
      'work.meal.ariaZoom': 'Enlarge 9MEAL9LIFE screenshot',
      'work.meal.ariaThumbs': 'Choose 9MEAL9LIFE screenshot',
      'work.meal.cap0': '9MEAL9LIFE store home page',
      'work.meal.summary': 'A fresh-food online store featuring an AI meal assistant that suggests recipes from what is already in your fridge, backed by a full store management panel.',
      'work.meal.f1': '157 products across 8 categories with quick search, cart, wishlist, and promo codes',
      'work.meal.f2': 'Smart fridge tool suggests meal sets and highlights missing ingredients to add',
      'work.meal.f3': 'Recipe guides add every needed ingredient to the cart in a single click',
      'work.meal.f4': 'Management panel for products, orders, customers, articles, feedback, and AI suggestion logs',
      'work.meal.inquire': 'Ask about a similar site',
      'work.poster.kind': 'Internal automation tool',
      'work.poster.summary': 'Automates posting rental listings to Facebook Groups and Marketplace directly through a Telegram Bot.',
      'work.poster.flowTitle': 'Actual workflow',
      'work.poster.privateBadge': 'Private codebase',
      'work.poster.s1Title': 'Send photos & details on Telegram',
      'work.poster.s1Desc': 'Only authorized user IDs can trigger actions and approve posts remotely.',
      'work.poster.s2Title': 'Gemini AI drafts listings',
      'work.poster.s2Desc': 'Writes parallel Vietnamese and English versions following custom formatting rules.',
      'work.poster.s3Title': 'Automated image preparation',
      'work.poster.s3Desc': 'Strips extra metadata, optimizes photos before upload, and clears temp files after each run.',
      'work.poster.s4Title': 'Post to groups & Marketplace',
      'work.poster.s4Desc': 'Publishes to target groups through a dedicated signed-in Chrome profile.',
      'work.poster.demoNote': 'Demo video shared privately on request.',
      'work.poster.f1': 'Controlled via Telegram with target group selection and approval before posting',
      'work.poster.f2': 'Scans and organizes joined groups by area',
      'work.poster.f3': 'Parallel Vietnamese group posts and English Marketplace listings',
      'work.poster.f4': 'Includes one-click Windows launchers built for non-technical operators',
      'work.poster.requestDemo': 'Request a demo',
      'services.title': 'Services',
      'services.subtitle': 'Expand any item to review the concrete scope of work.',
      'services.choose': 'Discuss this service',
      'services.s1.title': 'Business & e-commerce websites',
      'services.s1.desc': 'Online stores, landing pages, and clear order management systems.',
      'services.s1.i1': 'Landing pages for ad campaigns or service showcases',
      'services.s1.i2': 'Online stores with filters, shopping cart, and checkout',
      'services.s1.i3': 'Promo codes, order tracking, and customer management',
      'services.s1.i4': 'Admin panel to update content, pricing, and images',
      'services.s2.title': 'Booking & internal management systems',
      'services.s2.desc': 'Built for hotels, serviced apartments, clinics, spas, or teams needing custom dashboards.',
      'services.s2.i1': 'Listings with category, amenity, and price filters',
      'services.s2.i2': 'Booking forms, reservations, and status lookup',
      'services.s2.i3': 'Role-based permissions for admins and staff',
      'services.s2.i4': 'Overview dashboards for daily operations',
      'services.s3.title': 'Automation tools & AI integration',
      'services.s3.desc': 'Cut repetitive daily tasks with utilities tailored to your workflow.',
      'services.s3.i1': 'Telegram bots for remote commands and alerts',
      'services.s3.i2': 'Publishing assistants, image preparation, and data scripts',
      'services.s3.i3': 'AI integration (Gemini / Groq) for content drafting or Q&A',
      'services.s3.i4': 'Packaged Windows launchers for easy day-to-day runs',
      'services.s4.title': 'Upgrades, bug fixes & optimization',
      'services.s4.desc': 'Support for existing PHP/MySQL, React, or JavaScript websites needing fixes or new features.',
      'services.s4.i1': 'Fix functional, database, and layout issues',
      'services.s4.i2': 'Improve mobile responsiveness across screen sizes',
      'services.s4.i3': 'Speed up page loads and optimize image payloads',
      'services.s4.i4': 'Baseline security checks (SQL injection, CSRF, access control)',
      'packages.title': 'Service tiers',
      'packages.subtitle': 'Every project is quoted clearly around real scope before work begins — no hidden extras.',
      'packages.popular': 'Popular',
      'packages.cta': 'Request a quote',
      'packages.p1.name': 'Essential',
      'packages.p1.fit': 'Landing pages, personal sites, or compact business showcases.',
      'packages.p1.f1': 'Clean responsive layout for phones and desktops',
      'packages.p1.f2': 'Services, image gallery, and direct Zalo/Email buttons',
      'packages.p1.f3': 'Fast loading and clean social sharing previews',
      'packages.p1.f4': 'Live setup and basic content walkthrough',
      'packages.p2.name': 'Standard',
      'packages.p2.fit': 'Online stores, booking sites, or services with an admin panel.',
      'packages.p2.f1': 'Storefront, search, filters, and booking or checkout flow',
      'packages.p2.f2': 'Admin panel to manage items, pricing, and orders',
      'packages.p2.f3': 'User roles and baseline form and data protection',
      'packages.p2.f4': 'Full source code, database handover, and walkthrough',
      'packages.p3.name': 'Custom',
      'packages.p3.fit': 'Automation tools, AI workflows, or bespoke internal systems.',
      'packages.p3.f1': 'Workflow review and custom automation design',
      'packages.p3.f2': 'Telegram bots, browser automation, or data utilities',
      'packages.p3.f3': 'Third-party integrations (AI, email, payments)',
      'packages.p3.f4': 'Setup, real-world testing, and refinements',
      'support.title': 'Commitments & post-launch support',
      'support.subtitle': 'Delivering source code is half the job — keeping it reliable and easy to run matters just as much.',
      'support.c1.title': 'Goal-first scoping',
      'support.c1.desc': 'Focus strictly on what you actually need so you never pay for unused features.',
      'support.c2.title': 'Ready on every screen',
      'support.c2.desc': 'Checked across common phones and desktops so visitors navigate smoothly.',
      'support.c3.title': 'Domain & hosting setup',
      'support.c3.desc': 'Guidance registering your own domain and hosting, then launching live.',
      'support.c4.title': 'Source code & database handover',
      'support.c4.desc': 'Clean transfer of source code, database files, and admin access.',
      'support.c5.title': 'Walkthroughs & post-launch support',
      'support.c5.desc': 'Practical usage guides plus technical support per agreed project terms.',
      'support.c6.title': 'Clear scope & privacy',
      'support.c6.desc': 'Features, schedule, and quote locked upfront; credentials kept private.',
      'process.title': 'How we work',
      'process.subtitle': 'Clear milestones so you review early before final handover.',
      'process.s1.title': 'Discovery',
      'process.s1.desc': 'Align goals, references, and needed features.',
      'process.s2.title': 'Scope & quote',
      'process.s2.desc': 'Confirm deliverables, timeline, quote & deposit.',
      'process.s3.title': 'Working demo',
      'process.s3.desc': 'Build UI and core flows for early feedback.',
      'process.s4.title': 'Refinement & QA',
      'process.s4.desc': 'Revise based on feedback and test across phones and desktops.',
      'process.s5.title': 'Handover & support',
      'process.s5.desc': 'Deploy live, transfer source code, and provide a walkthrough.',
      'faq.title': 'Frequently asked questions',
      'faq.subtitle': 'Common questions before starting a website or automation project.',
      'faq.q1.q': 'What if I do not have a domain or hosting yet?',
      'faq.q1.a': 'No problem. I recommend suitable domain and hosting options registered under your own name, then handle setup and launch.',
      'faq.q2.q': 'How are pricing and payment structured?',
      'faq.q2.a': 'Every project is priced individually based on actual scope. Typically an agreed deposit starts the work, and the balance is settled after you approve the demo for handover.',
      'faq.q3.q': 'How long does a project usually take?',
      'faq.q3.a': 'It depends on complexity — a landing page finishes faster than an online store, booking system with admin panel, or custom automation tool. We confirm the schedule before starting.',
      'faq.q4.q': 'Can I add more features later?',
      'faq.q4.a': 'Yes. Code is structured for future updates. Any feature outside the original agreed scope is quoted clearly upfront before work begins.',
      'faq.q5.q': 'Can I manage content without technical skills?',
      'faq.q5.a': 'For projects with an admin panel, you can update products, rooms, pricing, and orders directly through the web interface. Handover always includes a practical walkthrough.',
      'faq.q6.q': 'Is bug-fix support included after handover?',
      'faq.q6.a': 'Yes. Bug-fix warranty and post-launch support terms are agreed clearly when confirming the project scope.',
      'contact.title': 'Start a conversation',
      'contact.lead': 'Reach out via Zalo, Email, or Facebook, or draft your inquiry on the right.',
      'contact.zaloLabel': 'Zalo / Phone',
      'contact.locationLabel': 'Location',
      'contact.locationVal': 'Ho Chi Minh City, Vietnam',
      'contact.copyPhone': 'Copy phone number',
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
      'form.packageLabel': 'Selected tier',
      'form.pkgUnsure': 'Help me choose the right tier',
      'form.pkgBasic': 'Essential',
      'form.pkgStandard': 'Standard',
      'form.pkgCustom': 'Custom',
      'form.noteLabel': 'Project details',
      'form.notePlaceholder': 'Your business, needed features, or reference links...',
      'form.previewToggle': 'Preview message text',
      'form.sendZalo': 'Copy & open Zalo',
      'form.sendEmail': 'Send via Email',
      'form.copyOnly': 'Copy message',
      'form.copiedBtn': 'Copied',
      'form.hint': 'Composed locally in your browser — never stored on any server.',
      'footer.top': 'Back to top',
      'lightbox.close': 'Close',
      'lightbox.prev': 'Previous image',
      'lightbox.next': 'Next image',
      'lightbox.ariaDots': 'Choose screenshot',
      'toast.copied': 'Message copied to clipboard.',
      'toast.copiedValue': 'Copied {val}.',
      'toast.zalo': 'Copied — paste it into the Zalo chat to send.',
      'toast.copyFail': 'Could not copy automatically. Please use Email or Zalo 0943786864.',
    },
  };

  /* ------------------------------------------------------------------------
     State & Core Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let currentLang = 'vi';
  let activePreviewKey = 'hotel';
  let activePosterStep = 0;
  const activeProjectIndex = { hotel: 0, meal: 0 };

  let autoCycleTimer = 0;
  let userPausedAuto = false;
  let stageHovered = false;

  let lbProject = 'hotel';
  let lbIndex = 0;
  let lbOpen = false;
  let lbOpenRaf = 0;
  let lbCloseTimer = 0;
  let lbDidDrag = false;
  let lastTriggerEl = null;

  let drawerOpen = false;
  let drawerOpenRaf = 0;
  let drawerCloseTimer = 0;

  let scrollLockCount = 0;
  let toastTimer = 0;

  const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || key;

  function lockBodyScroll() {
    if (scrollLockCount === 0) {
      const sbW = window.innerWidth - document.documentElement.clientWidth;
      document.body.classList.add('is-locked');
      if (sbW > 0) document.body.style.paddingRight = `${sbW}px`;
    }
    scrollLockCount += 1;
  }

  function unlockBodyScroll() {
    scrollLockCount = Math.max(0, scrollLockCount - 1);
    if (scrollLockCount === 0) {
      document.body.classList.remove('is-locked');
      document.body.style.paddingRight = '';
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
    } catch { /* fallback below */ }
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
     Spring Pill Trackers
     ------------------------------------------------------------------------ */
  function createPillTracker(container, pill, getTarget, { axis = 'x', response = 0.30, damping = 0.88 } = {}) {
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

    function move(instant = false) {
      const el = getTarget();
      if (!el || (!el.offsetParent && el.offsetWidth === 0)) {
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
      update: () => move(false),
      snap: () => move(true),
    };
  }

  let langTracker;
  let stageTracker;
  let navTracker;
  let wfTracker;

  /* ------------------------------------------------------------------------
     i18n Application
     ------------------------------------------------------------------------ */
  function applyLang(lang, { persist = true } = {}) {
    currentLang = lang === 'en' ? 'en' : 'vi';
    document.documentElement.lang = currentLang;

    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, currentLang); } catch { /* ignore */ }
    }

    const titleEl = $('title');
    if (titleEl) titleEl.textContent = t('meta.title');
    const metaDesc = $('#meta-description');
    if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));

    $$('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (I18N[currentLang][key] !== undefined) el.textContent = I18N[currentLang][key];
    });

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

    ['hotel', 'meal'].forEach((proj) => {
      const gallery = GALLERIES[proj];
      $$(`[data-switch-project="${proj}"]`).forEach((btn) => {
        const idx = Number(btn.dataset.switchIndex);
        const shot = gallery.images[idx];
        if (!shot) return;
        btn.setAttribute('aria-label', shot[currentLang]);
        const img = $('img', btn);
        if (img) img.setAttribute('alt', `${gallery.title} — ${shot[currentLang]}`);
      });
      renderProjectShot(proj, activeProjectIndex[proj], { animate: false });
    });

    renderStagePreview(activePreviewKey, { animate: false });
    renderPosterStep(activePosterStep, { animate: false });
    updateBriefPreview();
    renderLightboxContent();

    requestAnimationFrame(() => {
      langTracker?.update();
      stageTracker?.snap();
      navTracker?.snap();
      wfTracker?.snap();
    });
  }

  /* ------------------------------------------------------------------------
     Hero Cinema Stage Tabs + Gentle Auto-Cycle
     ------------------------------------------------------------------------ */
  const STAGE_ORDER = ['hotel', 'meal', 'poster'];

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

    $$('#stage-tabs .seg-btn').forEach((btn) => {
      const active = btn.dataset.preview === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      btn.setAttribute('tabindex', active ? '0' : '-1');
      if (active && panel) panel.setAttribute('aria-labelledby', btn.id);
    });

    stageTracker?.update();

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
        }, 150);
      } else {
        img.src = shot.src;
        img.alt = `${gallery.title} — ${shot[currentLang]}`;
      }
    }
  }

  function startAutoCycle() {
    window.clearInterval(autoCycleTimer);
    if (isReducedMotion() || userPausedAuto) return;
    autoCycleTimer = window.setInterval(() => {
      if (stageHovered || lbOpen || drawerOpen || document.hidden) return;
      const nextIdx = (STAGE_ORDER.indexOf(activePreviewKey) + 1) % STAGE_ORDER.length;
      renderStagePreview(STAGE_ORDER[nextIdx], { animate: true });
    }, AUTO_CYCLE_MS);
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
        }, 140);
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
     FB Room Poster 4-Step Flow Inspector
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

    if (animate) wfTracker?.update();
    else wfTracker?.snap();
  }

  /* ------------------------------------------------------------------------
     Scroll-Linked Cinema 3D Perspective, Progress Bar, Timeline & Nav Spy
     ------------------------------------------------------------------------ */
  let scrollRaf = 0;
  const navIds = ['work', 'services', 'packages', 'support', 'process', 'faq'];
  let currentNavId = '';

  function updateScrollEffects() {
    scrollRaf = 0;
    const y = window.scrollY || 0;
    const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.max(0, Math.min(1, y / docH));

    const bar = $('#scroll-progress');
    if (bar) bar.style.transform = `scaleX(${ratio.toFixed(4)})`;

    /* Hero Cinema Stage 3D Perspective settle */
    const cinema = $('#cinema-stage');
    if (cinema) {
      if (isReducedMotion()) {
        cinema.style.transform = '';
      } else {
        const vh = window.innerHeight || 800;
        const rect = cinema.parentElement.getBoundingClientRect();
        // Progress goes 0 (stage lower in viewport) -> 1 (settled near top/center)
        const p = Math.max(0, Math.min(1, (vh * 0.72 - rect.top) / (vh * 0.60)));
        const eased = 1 - Math.pow(1 - p, 2);
        const rotX = (1 - eased) * 6.5;
        const scale = 0.965 + eased * 0.035;
        const shiftY = (1 - eased) * 14;
        cinema.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      }
    }

    /* Timeline scroll progress fill */
    const railWrap = $('#process-rail-wrap');
    const railFill = $('#process-line-fill');
    if (railWrap && railFill) {
      const r = railWrap.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.85;
      const end = vh * 0.30;
      const p = isReducedMotion() ? 1 : Math.max(0, Math.min(1, (start - r.top) / Math.max(1, start - end)));
      railFill.style.transform = `scaleX(${p.toFixed(4)})`;
      const nodes = $$('.timeline-grid li', railWrap);
      nodes.forEach((li, idx) => {
        const thresh = nodes.length > 1 ? idx / (nodes.length - 1) : 0;
        li.classList.toggle('is-reached', p >= thresh - 0.06);
      });
    }

    /* Active nav section spy */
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
      navTracker?.update();
    }
  }

  function requestScrollTick() {
    if (!scrollRaf) scrollRaf = requestAnimationFrame(updateScrollEffects);
  }

  /* ------------------------------------------------------------------------
     Cursor-Tracking Hairline Rim-Glow (fine-pointer desktop only)
     ------------------------------------------------------------------------ */
  function initRimGlow() {
    $$('[data-rim]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        if (!isFinePointer() || isReducedMotion()) return;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        el.style.setProperty('--rim-x', `${(e.clientX - r.left).toFixed(1)}px`);
        el.style.setProperty('--rim-y', `${(e.clientY - r.top).toFixed(1)}px`);
        el.style.setProperty('--rim-o', '1');
      }, { passive: true });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--rim-o', '0');
      }, { passive: true });
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer (Dialog Focus Trap + Escape + Scroll Lock)
     ------------------------------------------------------------------------ */
  function openDrawer(trigger) {
    const drawer = $('#mobile-drawer');
    const scrim = $('#drawer-scrim');
    const toggle = $('#menu-toggle');
    if (!drawer || !scrim || drawerOpen) return;

    drawerOpen = true;
    lastTriggerEl = trigger || toggle;
    window.clearTimeout(drawerCloseTimer);
    cancelAnimationFrame(drawerOpenRaf);

    scrim.hidden = false;
    drawer.hidden = false;
    lockBodyScroll();
    toggle?.setAttribute('aria-expanded', 'true');

    drawerOpenRaf = requestAnimationFrame(() => {
      scrim.classList.add('is-open');
      drawer.classList.add('is-open');
      $('#drawer-close')?.focus();
    });
  }

  function closeDrawer({ restoreFocus = true } = {}) {
    const drawer = $('#mobile-drawer');
    const scrim = $('#drawer-scrim');
    const toggle = $('#menu-toggle');
    if (!drawer || !scrim || !drawerOpen) return;

    drawerOpen = false;
    cancelAnimationFrame(drawerOpenRaf);
    scrim.classList.remove('is-open');
    drawer.classList.remove('is-open');
    toggle?.setAttribute('aria-expanded', 'false');

    drawerCloseTimer = window.setTimeout(() => {
      if (drawerOpen) return;
      drawer.hidden = true;
      scrim.hidden = true;
      unlockBodyScroll();
      if (restoreFocus && lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    }, isReducedMotion() ? 10 : 280);
  }

  /* ------------------------------------------------------------------------
     Swipeable Elastic Lightbox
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
    cancelAnimationFrame(lbOpenRaf);
    lastTriggerEl = trigger || document.activeElement;
    lbProject = proj;
    const len = GALLERIES[proj].images.length;
    lbIndex = ((idx % len) + len) % len;
    lbDidDrag = false;
    snapLightboxImg();
    renderLightboxContent();

    if (!lbOpen) {
      lbOpen = true;
      lb.hidden = false;
      lockBodyScroll();
      lbOpenRaf = requestAnimationFrame(() => {
        lb.classList.add('is-open');
        $('#lightbox-close')?.focus();
      });
    }
  }

  function closeLightbox() {
    const lb = $('#lightbox');
    if (!lb || !lbOpen) return;
    lbOpen = false;
    cancelAnimationFrame(lbOpenRaf);
    lb.classList.remove('is-open');

    lbCloseTimer = window.setTimeout(() => {
      if (lbOpen) return;
      lb.hidden = true;
      unlockBodyScroll();
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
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
      const atEdge = (lbIndex === 0 && dx > 0) || (lbIndex === len - 1 && dx < 0);
      const width = stage.getBoundingClientRect().width || 360;
      const visualX = atEdge ? rubberband(dx, width * 0.65) : dx;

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
      if (projected < -68 && lbIndex < len - 1) stepLightbox(1);
      else if (projected > 68 && lbIndex > 0) stepLightbox(-1);
      else {
        lbXSpring.setTarget(0, vel * 0.25);
        scheduleSpring(lbSpringTask);
      }
    };

    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
  }

  /* ------------------------------------------------------------------------
     Brief Builder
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
        `Hi Jun Bùi,${name ? ` I'm ${name}.` : ''}`,
        `Service needed: ${serviceText}`,
        `Selected tier: ${pkgText}`,
      ];
      if (note) lines.push(`Project details: ${note}`);
      return lines.join('\n');
    }

    const lines = [
      `Chào Jun Bùi,${name ? ` mình là ${name}.` : ''}`,
      `Dịch vụ cần tư vấn: ${serviceText}`,
      `Gói dự kiến: ${pkgText}`,
    ];
    if (note) lines.push(`Nội dung: ${note}`);
    return lines.join('\n');
  }

  function updateBriefPreview() {
    const pre = $('#brief-preview-text');
    const note = $('#f-note');
    const counter = $('#note-counter');
    if (pre) pre.textContent = buildBriefMessage();
    if (note && counter) {
      counter.textContent = `${Math.min(MAX_NOTE_LEN, note.value.length)} / ${MAX_NOTE_LEN}`;
    }
  }

  function scrollToContactAndFocus() {
    $('#contact')?.scrollIntoView({ behavior: isReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    window.setTimeout(() => $('#f-note')?.focus({ preventScroll: true }), isReducedMotion() ? 20 : 420);
  }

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
     Init & Event Wiring
     ------------------------------------------------------------------------ */
  function init() {
    let saved = 'vi';
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === 'en' || raw === 'vi') saved = raw;
    } catch { /* ignore */ }

    langTracker = createPillTracker(
      $('.lang-switch'),
      $('.lang-switch .seg-pill'),
      () => $('.lang-switch .seg-btn.is-active'),
      { axis: 'x', response: 0.28, damping: 0.88 }
    );

    stageTracker = createPillTracker(
      $('#stage-tabs'),
      $('#stage-tabs .seg-pill'),
      () => $('#stage-tabs .seg-btn.is-active'),
      { axis: 'x', response: 0.30, damping: 0.88 }
    );

    navTracker = createPillTracker(
      $('#site-nav'),
      $('#nav-morph-pill'),
      () => $('#site-nav a.is-active'),
      { axis: 'x', response: 0.34, damping: 0.92 }
    );

    wfTracker = createPillTracker(
      $('.wf-list-wrap'),
      $('#wf-spring-indicator'),
      () => $('.wf-step-btn.is-active'),
      { axis: 'y', response: 0.32, damping: 0.92 }
    );

    applyLang(saved, { persist: false });

    const yearEl = $('#year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    $$('.lang-switch .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.lang !== currentLang) applyLang(btn.dataset.lang);
      });
    });

    /* Hero stage tabs + WAI-ARIA keyboard + pause auto-cycle on interaction */
    const cinemaStage = $('#cinema-stage');
    cinemaStage?.addEventListener('pointerenter', () => { stageHovered = true; }, { passive: true });
    cinemaStage?.addEventListener('pointerleave', () => { stageHovered = false; }, { passive: true });
    cinemaStage?.addEventListener('focusin', () => { stageHovered = true; });
    cinemaStage?.addEventListener('focusout', () => { stageHovered = false; });

    const stageTabBtns = $$('#stage-tabs .seg-btn');
    stageTabBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        userPausedAuto = true;
        window.clearInterval(autoCycleTimer);
        renderStagePreview(btn.dataset.preview);
      });
      btn.addEventListener('keydown', (e) => {
        let next = -1;
        if (e.key === 'ArrowRight') next = (idx + 1) % stageTabBtns.length;
        else if (e.key === 'ArrowLeft') next = (idx - 1 + stageTabBtns.length) % stageTabBtns.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = stageTabBtns.length - 1;
        if (next >= 0) {
          e.preventDefault();
          userPausedAuto = true;
          window.clearInterval(autoCycleTimer);
          stageTabBtns[next].focus();
          renderStagePreview(stageTabBtns[next].dataset.preview);
        }
      });
    });

    const openStageLb = (trigger) => {
      if (activePreviewKey === 'poster') return;
      userPausedAuto = true;
      window.clearInterval(autoCycleTimer);
      openLightbox(activePreviewKey, 0, trigger);
    };
    $('#stage-open')?.addEventListener('click', (e) => openStageLb(e.currentTarget));
    $('#stage-zoom-btn')?.addEventListener('click', (e) => openStageLb(e.currentTarget));

    $$('[data-switch-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderProjectShot(btn.dataset.switchProject, Number(btn.dataset.switchIndex));
      });
    });

    $$('[data-lightbox-project]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        openLightbox(btn.dataset.lightboxProject, Number(btn.dataset.lightboxIndex), e.currentTarget);
      });
    });

    $$('[data-wf-step]').forEach((btn) => {
      btn.addEventListener('click', () => renderPosterStep(Number(btn.dataset.wfStep)));
    });

    $$('[data-select-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sel = $('#f-service');
        if (sel) sel.value = btn.dataset.selectService;
        updateBriefPreview();
        scrollToContactAndFocus();
      });
    });

    $$('[data-select-package]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sel = $('#f-package');
        if (sel) sel.value = btn.dataset.selectPackage;
        updateBriefPreview();
        scrollToContactAndFocus();
      });
    });

    /* Services & FAQ Accordions */
    $$('.idx-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.idx-item');
        if (!item) return;
        const willOpen = !item.classList.contains('is-open');
        item.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', String(willOpen));
      });
    });

    $$('.faq-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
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

    $('#btn-copy')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      const label = $('#btn-copy-label');
      const ok = await copyText(buildBriefMessage());
      if (ok) {
        btn.classList.add('is-copied');
        if (label) label.textContent = t('form.copiedBtn');
        showToast(t('toast.copied'));
        window.setTimeout(() => {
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
      const subject = currentLang === 'en' ? 'Project inquiry — Jun Bùi' : 'Trao đổi dự án — Jun Bùi';
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildBriefMessage())}`;
    });

    $('#menu-toggle')?.addEventListener('click', (e) => openDrawer(e.currentTarget));
    $('#drawer-close')?.addEventListener('click', () => closeDrawer());
    $('#drawer-scrim')?.addEventListener('click', () => closeDrawer());
    $$('[data-drawer-link]').forEach((link) => {
      link.addEventListener('click', () => closeDrawer({ restoreFocus: false }));
    });

    $('#lightbox-close')?.addEventListener('click', closeLightbox);
    $('#lightbox-prev')?.addEventListener('click', () => stepLightbox(-1));
    $('#lightbox-next')?.addEventListener('click', () => stepLightbox(1));
    $('#lightbox')?.addEventListener('click', (e) => {
      if (lbDidDrag) { lbDidDrag = false; return; }
      if (e.target.id === 'lightbox') closeLightbox();
    });
    initLightboxSwipe();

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
        window.clearInterval(autoCycleTimer);
        const cinema = $('#cinema-stage');
        if (cinema) cinema.style.transform = '';
      } else {
        startAutoCycle();
      }
      requestScrollTick();
    });

    initRimGlow();
    requestScrollTick();
    startAutoCycle();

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
