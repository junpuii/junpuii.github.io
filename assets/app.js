(() => {
  'use strict';

  const STORAGE_KEY = 'junpuii_lang';
  const ZALO_PHONE = '0943786864';
  const CONTACT_EMAIL = 'junbui1809@gmail.com';
  const MAX_NOTE_LEN = 600;

  const prefersReducedMotion = (() => {
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  })();

  const supportsFineHover = (() => {
    try {
      return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    } catch {
      return false;
    }
  })();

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
        { src: 'assets/images/meal-blog.webp', vi: 'Cẩm nang ẩm thực Recipe-To-Cart', en: 'Recipe-to-cart cooking guide' },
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
        label: 'Bước 03 — Chuẩn hóa ảnh & dọn file tạm',
        text: 'Pillow xử lý làm sạch metadata và chuẩn hóa ảnh trước khi tải lên, đồng thời tự xóa thư mục tạm sau mỗi lượt đăng để tránh đầy ổ đĩa.',
      },
      {
        label: 'Bước 04 — Đăng bài tự động qua Playwright',
        text: 'Thao tác trình duyệt bằng Chrome profile riêng đã đăng nhập sẵn, hỗ trợ đăng vào nhóm ghim cố định và Facebook Marketplace kèm danh sách nhóm quản lý theo khu vực.',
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
      'meta.title': 'Jun Bùi — Thiết kế Website & Công cụ Tự động hóa',
      'meta.description': 'Jun Bùi — Building web products and automation tools. Thiết kế website bán hàng, đặt phòng, hệ thống quản lý nội bộ và công cụ tự động hóa tích hợp AI theo yêu cầu.',
      'nav.skip': 'Bỏ qua đến nội dung chính',
      'nav.ariaMain': 'Điều hướng chính',
      'nav.ariaLang': 'Chọn ngôn ngữ',
      'nav.ariaMenuOpen': 'Mở menu điều hướng',
      'nav.ariaMenuClose': 'Đóng menu',
      'nav.ariaMobile': 'Menu di động',
      'nav.work': 'Dự án',
      'nav.services': 'Dịch vụ',
      'nav.support': 'Hỗ trợ',
      'nav.packages': 'Gói làm',
      'nav.process': 'Quy trình',
      'nav.faq': 'Hỏi đáp',
      'nav.contact': 'Liên hệ',
      'nav.cta': 'Trao đổi',
      'hero.status': 'Nhận dự án web & tự\u00a0động\u00a0hóa tại TP.\u00a0HCM',
      'hero.title': 'Website và công\u00a0cụ tự\u00a0động\u00a0hóa được thiết\u00a0kế để vận\u00a0hành thật.',
      'hero.lead': 'Nhận xây dựng website bán hàng, đặt phòng, hệ thống quản lý và tool tự động hóa tích hợp AI — gọn, dễ dùng, báo giá theo yêu cầu và hỗ trợ rõ ràng sau bàn giao.',
      'hero.bio': 'Building web products and automation tools.',
      'hero.ctaPrimary': 'Nhắn trao đổi nhu cầu',
      'hero.ctaSecondary': 'Xem dự án thực tế',
      'hero.meta1Label': 'Hình thức hợp tác',
      'hero.meta1Val': 'Làm việc trực tiếp, báo giá theo yêu\u00a0cầu',
      'hero.meta2Label': 'Khu vực',
      'hero.meta2Val': 'TP.\u00a0Hồ\u00a0Chí\u00a0Minh & từ xa toàn\u00a0quốc',
      'hero.ariaPreview': 'Xem trước dự án',
      'hero.ariaZoom': 'Phóng to ảnh xem trước',
      'hero.zoomHint': 'Phóng to',
      'hero.previewHotelDesc': 'Đặt phòng, tra cứu đơn & quản trị khách\u00a0sạn',
      'hero.previewMealDesc': 'Cửa hàng thực phẩm & trợ lý Bếp Trưởng AI',
      'hero.previewPosterDesc': 'Bot Telegram, Gemini AI & Playwright Chrome',
      'hero.countPhotos': '{n} ảnh',
      'hero.countFlow': '4 bước',
      'stage.poster.n1': 'Telegram Bot',
      'stage.poster.d1': 'Nhận ảnh & duyệt bài từ xa',
      'stage.poster.n2': 'Gemini AI',
      'stage.poster.d2': 'Soạn song ngữ Việt – Anh',
      'stage.poster.n3': 'Xử lý ảnh',
      'stage.poster.d3': 'Chuẩn hóa & dọn file tạm',
      'stage.poster.n4': 'Playwright Chrome',
      'stage.poster.d4': 'Đăng nhóm & Marketplace',
      'stage.poster.cta': 'Xem chi tiết quy trình',
      'profile.aria': 'Nền tảng và công nghệ',
      'profile.p1Label': 'Nền tảng',
      'profile.p1Val': 'Sinh viên CNTT & kinh nghiệm thực tế',
      'profile.p1Desc': 'Đang theo học CNTT và có trải nghiệm vận hành mảng cho thuê căn hộ dịch vụ, BĐS.',
      'profile.p2Label': 'Web & cơ sở dữ liệu',
      'profile.p2Desc': 'Hệ thống bán hàng, đặt phòng, API JSON, phân quyền và trang quản trị dễ dùng.',
      'profile.p3Label': 'Giao diện hiện đại',
      'profile.p3Desc': 'Tối ưu responsive trên điện thoại, thao tác mượt và chuyển động tiết chế.',
      'profile.p4Label': 'Tự động hóa & AI',
      'profile.p4Desc': 'Bot Telegram, tự động hóa trình duyệt, Node.js/Express và tích hợp API AI.',
      'work.title': 'Dự án thực tế',
      'work.subtitle': 'Các sản phẩm web và công cụ tự động hóa đã xây dựng hoàn chỉnh. Chọn ảnh thu nhỏ để chuyển màn hình hoặc nhấn ảnh lớn để phóng to.',
      'work.viewSource': 'Xem mã nguồn GitHub',
      'work.ariaStack': 'Công nghệ sử dụng',
      'work.hotel.kind': 'Website đặt phòng & quản trị',
      'work.hotel.ariaZoom': 'Phóng to ảnh Grand Hotel Booking',
      'work.hotel.ariaThumbs': 'Chọn ảnh Grand Hotel Booking',
      'work.hotel.cap0': 'Trang chủ & tìm phòng trống',
      'work.hotel.summary': 'Hệ thống đặt phòng khách sạn hoàn chỉnh gồm giao diện khách hàng, tra cứu & hủy đơn trực tuyến, API JSON và cổng quản trị phân quyền cho Admin và Lễ tân.',
      'work.hotel.f1': 'Danh mục 28 phòng mẫu thuộc 7 hạng phòng, lọc theo giá, tiện nghi và kiểm tra phòng trống',
      'work.hotel.f2': 'Đặt phòng trực tuyến kèm tạm tính chi phí, thuế, phí dịch vụ và phiếu xác nhận đơn',
      'work.hotel.f3': 'Trang quản trị phòng, hạng phòng, đơn đặt và bảng thống kê tổng quan',
      'work.hotel.f4': 'Tích hợp CSRF token, PDO prepared statements, rate limiting và bảo vệ bằng .htaccess',
      'work.hotel.inquire': 'Tư vấn web tương tự',
      'work.meal.kind': 'Website bán hàng & trợ lý AI',
      'work.meal.ariaZoom': 'Phóng to ảnh 9MEAL9LIFE',
      'work.meal.ariaThumbs': 'Chọn ảnh 9MEAL9LIFE',
      'work.meal.cap0': 'Trang chủ 9MEAL9LIFE',
      'work.meal.summary': 'Cửa hàng thực phẩm tươi sạch và mâm cơm nấu nhanh tích hợp trợ lý Bếp Trưởng AI (Groq / Gemini), gợi ý món ăn theo nguyên liệu sẵn có trong tủ lạnh và trang quản trị đa mục.',
      'work.meal.f1': 'Danh mục 157 sản phẩm qua 8 nhóm, tìm kiếm nhanh, lọc giá, giỏ hàng, yêu thích và mã giảm giá',
      'work.meal.f2': 'Tủ lạnh thông minh gợi ý set món phù hợp và tách rõ nguyên liệu cần mua bù',
      'work.meal.f3': 'Cẩm nang công thức cho phép thêm nhanh cả bộ nguyên liệu vào giỏ hàng',
      'work.meal.f4': 'Khu vực quản trị sản phẩm, đơn hàng, khách hàng, bài viết, phản hồi và nhật ký AI',
      'work.meal.inquire': 'Tư vấn web tương tự',
      'work.poster.kind': 'Công cụ tự động hóa nội bộ',
      'work.poster.summary': 'Công cụ tự động hóa quy trình đăng tin cho thuê phòng và căn hộ lên Facebook Groups cùng Marketplace, vận hành trực tiếp qua Telegram Bot để giảm thao tác lặp lại mỗi ngày.',
      'work.poster.flowTitle': 'Luồng vận hành thực tế',
      'work.poster.privateBadge': 'Mã nguồn riêng tư',
      'work.poster.s1Title': 'Gửi ảnh & thông tin qua Telegram',
      'work.poster.s1Desc': 'Chỉ tài khoản được cấp quyền mới điều khiển và duyệt bài từ xa.',
      'work.poster.s2Title': 'Gemini AI viết lại nội dung',
      'work.poster.s2Desc': 'Tự động sinh bản tiếng Việt và tiếng Anh theo bộ quy tắc riêng.',
      'work.poster.s3Title': 'Làm sạch & xử lý ảnh',
      'work.poster.s3Desc': 'Chuẩn hóa ảnh trước khi đăng và tự dọn file tạm sau mỗi lượt chạy.',
      'work.poster.s4Title': 'Đăng nhóm & Marketplace',
      'work.poster.s4Desc': 'Tự động đăng vào các nhóm mục tiêu qua trình duyệt Chrome cấu hình riêng.',
      'work.poster.demoNote': 'Video demo thao tác thực tế được gửi riêng khi trao đổi công việc.',
      'work.poster.f1': 'Điều khiển hoàn toàn qua Telegram, chọn nhóm và duyệt nội dung trước khi đăng',
      'work.poster.f2': 'Quét và quản lý danh sách nhóm đã tham gia theo từng khu\u00a0vực',
      'work.poster.f3': 'Tạo song song bài tiếng Việt cho nhóm nội địa và tiếng Anh cho Marketplace',
      'work.poster.f4': 'Có sẵn file khởi chạy nhanh trên Windows cho người không rành kỹ thuật',
      'work.poster.requestDemo': 'Yêu cầu xem demo',
      'services.title': 'Dịch vụ cung cấp',
      'services.subtitle': 'Mỗi hạng mục được trao đổi kỹ theo nhu cầu thực tế để làm đúng phần cần dùng, không nhồi tính năng dư thừa.',
      'services.choose': 'Chọn hạng mục này',
      'services.s1.title': 'Website kinh doanh & bán hàng',
      'services.s1.desc': 'Dành cho cửa hàng, cá nhân kinh doanh và doanh nghiệp nhỏ muốn có trang giới thiệu rõ ràng hoặc bán hàng trực tuyến.',
      'services.s1.i1': 'Landing page chạy quảng cáo hoặc giới thiệu dịch vụ',
      'services.s1.i2': 'Website cửa hàng có lọc sản phẩm, giỏ hàng và đặt hàng',
      'services.s1.i3': 'Mã giảm giá, theo dõi đơn và quản lý khách hàng',
      'services.s1.i4': 'Trang quản trị để tự cập nhật nội dung, giá và hình ảnh',
      'services.s2.title': 'Website đặt phòng & quản lý nội bộ',
      'services.s2.desc': 'Phù hợp khách sạn, căn hộ dịch vụ, phòng trọ mini, spa hoặc đơn vị cần bảng điều khiển theo dõi dữ liệu.',
      'services.s2.i1': 'Trang xem phòng/dịch vụ, lọc theo tiêu chí và giá',
      'services.s2.i2': 'Đặt lịch, giữ phòng và tra cứu trạng thái đơn',
      'services.s2.i3': 'Phân quyền nhiều vai trò (quản trị viên, nhân viên)',
      'services.s2.i4': 'Dashboard thống kê phục vụ vận hành',
      'services.s3.title': 'Tool tự động hóa & tích hợp AI',
      'services.s3.desc': 'Giảm thao tác lặp đi lặp lại mỗi ngày bằng công cụ viết riêng cho quy trình làm việc của bạn.',
      'services.s3.i1': 'Bot Telegram điều khiển tác vụ và gửi thông báo',
      'services.s3.i2': 'Công cụ đăng bài, xử lý ảnh và tổng hợp dữ liệu',
      'services.s3.i3': 'Tích hợp Gemini / Groq AI viết nội dung hoặc hỏi đáp',
      'services.s3.i4': 'Đóng gói file chạy thuận tiện trên Windows',
      'services.s4.title': 'Nâng cấp, sửa lỗi & tối ưu web có sẵn',
      'services.s4.desc': 'Hỗ trợ các website PHP/MySQL, React hoặc JavaScript đang gặp lỗi, giao diện cũ hoặc cần mở rộng thêm chức năng.',
      'services.s4.i1': 'Sửa lỗi chức năng, lỗi cơ sở dữ liệu và lỗi hiển thị',
      'services.s4.i2': 'Chỉnh giao diện tương thích mượt trên điện thoại',
      'services.s4.i3': 'Tối ưu tốc độ tải trang và dung lượng hình ảnh',
      'services.s4.i4': 'Rà soát bảo mật cơ bản (SQL Injection, CSRF, phân quyền)',
      'support.title': 'Hỗ trợ & cam\u00a0kết khi làm\u00a0việc',
      'support.subtitle': 'Không dừng lại ở việc giao file code — phần quan trọng là giúp bạn vận hành ổn định và yên tâm sử dụng lâu dài.',
      'support.c1.title': 'Tư vấn đúng nhu cầu thực tế',
      'support.c1.desc': 'Nghe kỹ mục tiêu kinh doanh trước khi đề xuất giải pháp, tránh tốn chi phí cho những tính năng không sử dụng.',
      'support.c2.title': 'Chuẩn điện thoại & máy tính',
      'support.c2.desc': 'Kiểm tra giao diện trên nhiều kích thước màn hình để khách truy cập xem rõ và thao tác thuận tiện.',
      'support.c3.title': 'Hỗ trợ tên miền & hosting',
      'support.c3.desc': 'Hướng dẫn mua hoặc cấu hình tên miền, hosting đứng tên bạn và đưa website lên mạng hoạt động hoàn chỉnh.',
      'support.c4.title': 'Bàn giao đầy đủ mã nguồn',
      'support.c4.desc': 'Chuyển giao mã nguồn, cơ sở dữ liệu và tài khoản quản trị rõ ràng sau khi hoàn tất nghiệm thu.',
      'support.c5.title': 'Hướng dẫn & hỗ trợ sau bàn giao',
      'support.c5.desc': 'Hướng dẫn cách tự đăng bài, quản lý đơn và hỗ trợ xử lý lỗi kỹ thuật phát sinh theo thỏa thuận dự án.',
      'support.c6.title': 'Minh bạch phạm vi & bảo mật',
      'support.c6.desc': 'Thống nhất danh sách tính năng, tiến độ và chi phí trước khi bắt tay làm; bảo mật thông tin tài khoản và dữ liệu.',
      'packages.title': 'Gói triển khai tham khảo',
      'packages.subtitle': 'Chi phí phụ thuộc vào số trang, tính năng và mức độ tùy chỉnh. Gửi mô tả ngắn để nhận báo giá chi tiết và thời gian dự kiến.',
      'packages.quote': 'Báo giá theo yêu cầu',
      'packages.popular': 'Phổ biến',
      'packages.cta': 'Nhận báo giá gói này',
      'packages.p1.name': 'Cơ bản',
      'packages.p1.fit': 'Hợp làm landing page, web giới thiệu cá nhân hoặc cửa hàng nhỏ.',
      'packages.p1.f1': 'Thiết kế giao diện gọn đẹp, chuẩn điện thoại',
      'packages.p1.f2': 'Thông tin dịch vụ, thư viện ảnh và nút liên hệ Zalo/Email',
      'packages.p1.f3': 'Tối ưu tốc độ tải và thẻ chia sẻ mạng xã hội',
      'packages.p1.f4': 'Hỗ trợ đưa lên mạng và hướng dẫn chỉnh nội dung cơ bản',
      'packages.p2.name': 'Tiêu chuẩn',
      'packages.p2.fit': 'Hợp làm web bán hàng, web đặt phòng hoặc dịch vụ có trang quản trị.',
      'packages.p2.f1': 'Đầy đủ giao diện khách hàng, tìm kiếm, lọc và đặt hàng/đặt phòng',
      'packages.p2.f2': 'Trang quản trị tự cập nhật sản phẩm, phòng, giá và đơn',
      'packages.p2.f3': 'Phân quyền người dùng và bảo mật form/API cơ bản',
      'packages.p2.f4': 'Bàn giao mã nguồn, cơ sở dữ liệu và hướng dẫn vận hành',
      'packages.p3.name': 'Theo yêu cầu',
      'packages.p3.fit': 'Hợp viết tool tự động hóa, tích hợp AI hoặc hệ thống quản lý riêng.',
      'packages.p3.f1': 'Phân tích quy trình hiện tại và thiết kế luồng xử lý riêng',
      'packages.p3.f2': 'Bot Telegram, tự động hóa trình duyệt hoặc xử lý dữ liệu',
      'packages.p3.f3': 'Tích hợp API bên thứ ba (AI, gửi mail, thanh toán)',
      'packages.p3.f4': 'Cài đặt, hướng dẫn chạy thực tế và hỗ trợ tinh chỉnh',
      'process.title': 'Quy trình làm việc',
      'process.subtitle': 'Rõ ràng từng mốc để bạn chủ động theo dõi tiến độ và kiểm tra trước khi nghiệm thu đầy đủ.',
      'process.s1.title': 'Trao đổi yêu cầu',
      'process.s1.desc': 'Làm rõ mục tiêu, mẫu tham khảo, danh sách tính năng và thời gian mong muốn.',
      'process.s2.title': 'Chốt phạm vi & chi phí',
      'process.s2.desc': 'Gửi tóm tắt hạng mục, số vòng chỉnh sửa, tiến độ, báo giá và đặt cọc thống nhất.',
      'process.s3.title': 'Dựng bản demo',
      'process.s3.desc': 'Triển khai giao diện và tính năng cốt lõi để bạn xem trực tiếp và góp ý sớm.',
      'process.s4.title': 'Hoàn thiện & kiểm thử',
      'process.s4.desc': 'Chỉnh sửa theo phản hồi, kiểm tra trên điện thoại/máy tính và xử lý lỗi trước nghiệm thu.',
      'process.s5.title': 'Bàn giao & hỗ trợ',
      'process.s5.desc': 'Cài đặt lên host, bàn giao mã nguồn/tài liệu hướng dẫn và đồng hành sau khi đi vào chạy thật.',
      'faq.title': 'Câu hỏi thường gặp',
      'faq.subtitle': 'Những điều khách hàng thường hỏi trước khi bắt đầu làm website hoặc tool tự động hóa.',
      'faq.nudge': 'Còn câu hỏi khác? Nhắn trực tiếp',
      'faq.q1.q': 'Chưa có tên miền và hosting thì làm thế nào?',
      'faq.q1.a': 'Không vấn đề gì. Mình sẽ tư vấn gói tên miền và hosting phù hợp với nhu cầu (để bạn đứng tên sở hữu trực tiếp), rồi hỗ trợ cài đặt và trỏ web lên hoạt động hoàn chỉnh.',
      'faq.q2.q': 'Chi phí và hình thức thanh toán ra sao?',
      'faq.q2.a': 'Mỗi dự án được báo giá riêng dựa trên số lượng trang và tính năng thực tế. Quy trình chuẩn là cọc một phần theo thỏa thuận để bắt đầu, xem demo ổn định rồi mới thanh toán phần còn lại khi bàn giao.',
      'faq.q3.q': 'Thời gian hoàn thiện mất khoảng bao lâu?',
      'faq.q3.a': 'Tùy độ phức tạp: trang giới thiệu hoặc landing page thường nhanh hơn web bán hàng, đặt phòng có trang quản trị hoặc tool tự động hóa. Thời hạn cụ thể luôn được chốt trước khi bắt đầu.',
      'faq.q4.q': 'Làm xong có phát sinh thêm tính năng mới được không?',
      'faq.q4.a': 'Được. Mã nguồn được viết rõ ràng để dễ mở rộng sau này. Nếu yêu cầu nằm ngoài danh sách đã chốt ban đầu, mình sẽ báo trước chi phí và thời gian làm thêm để bạn dễ quyết định.',
      'faq.q5.q': 'Tôi không rành kỹ thuật thì có tự quản lý được không?',
      'faq.q5.a': 'Với web có trang quản trị, bạn có thể tự thêm/sửa sản phẩm, phòng, giá và xem đơn hàng ngay trên giao diện tiếng Việt. Khi bàn giao mình luôn kèm hướng dẫn sử dụng chi tiết.',
      'faq.q6.q': 'Sau khi bàn giao có được hỗ trợ sửa lỗi không?',
      'faq.q6.a': 'Có. Thời gian bảo hành lỗi kỹ thuật và phạm vi hỗ trợ sau bàn giao được thống nhất rõ ngay khi chốt dự án, để bạn yên tâm khi đưa vào vận hành thực tế.',
      'contact.title': 'Bắt đầu trao đổi dự án',
      'contact.lead': 'Gửi ngắn gọn nhu cầu của bạn qua Zalo, Email, Facebook hoặc điền biểu mẫu bên cạnh để tạo sẵn nội dung tin nhắn gửi nhanh.',
      'contact.zaloLabel': 'Zalo / Điện thoại',
      'contact.locationLabel': 'Địa điểm',
      'contact.locationVal': 'TP. Hồ Chí Minh, Việt Nam',
      'contact.copyPhone': 'Sao chép số điện thoại',
      'contact.copyEmail': 'Sao chép email',
      'form.title': 'Tạo nhanh tin nhắn yêu cầu',
      'form.nameLabel': 'Tên của bạn',
      'form.namePlaceholder': 'Ví dụ: Anh Minh / Chị Lan',
      'form.serviceLabel': 'Hạng mục quan tâm',
      'form.optEcommerce': 'Website kinh doanh & bán hàng',
      'form.optBooking': 'Website đặt phòng & quản lý nội bộ',
      'form.optAutomation': 'Tool tự động hóa & tích hợp AI',
      'form.optMaintenance': 'Nâng cấp, sửa lỗi & tối ưu web có sẵn',
      'form.optOther': 'Nhu cầu khác',
      'form.packageLabel': 'Gói tham khảo',
      'form.pkgUnsure': 'Cần tư vấn chọn gói phù hợp',
      'form.pkgBasic': 'Cơ bản (báo giá theo yêu cầu)',
      'form.pkgStandard': 'Tiêu chuẩn (báo giá theo yêu cầu)',
      'form.pkgCustom': 'Theo yêu cầu (báo giá theo yêu cầu)',
      'form.noteLabel': 'Mô tả ngắn nhu cầu',
      'form.notePlaceholder': 'Mô tả ngành nghề, tính năng cần có hoặc đường dẫn tham khảo...',
      'form.previewToggle': 'Xem trước nội dung tin nhắn',
      'form.sendZalo': 'Chép & mở Zalo',
      'form.sendEmail': 'Gửi qua Email',
      'form.copyOnly': 'Sao chép',
      'form.copiedBtn': 'Đã sao chép',
      'form.hint': 'Nội dung được tạo ngay trên trình duyệt của bạn, không lưu thông tin lên máy\u00a0chủ trung\u00a0gian.',
      'footer.top': 'Về đầu trang',
      'lightbox.close': 'Đóng',
      'lightbox.prev': 'Ảnh trước',
      'lightbox.next': 'Ảnh tiếp',
      'lightbox.ariaDots': 'Chọn ảnh',
      'toast.copied': 'Đã sao chép nội dung tin nhắn.',
      'toast.copiedValue': 'Đã sao chép {val}.',
      'toast.zalo': 'Đã sao chép — dán vào Zalo vừa mở để gửi.',
      'toast.copyFail': 'Không thể tự sao chép. Vui lòng gửi qua Email hoặc nhắn Zalo 0943786864.',
    },
    en: {
      'meta.title': 'Jun Bùi — Web Development & Automation Services',
      'meta.description': 'Jun Bùi — Building web products and automation tools. Custom e-commerce websites, booking platforms, internal dashboards, and AI automation tools.',
      'nav.skip': 'Skip to main content',
      'nav.ariaMain': 'Primary navigation',
      'nav.ariaLang': 'Language selector',
      'nav.ariaMenuOpen': 'Open navigation menu',
      'nav.ariaMenuClose': 'Close menu',
      'nav.ariaMobile': 'Mobile menu',
      'nav.work': 'Projects',
      'nav.services': 'Services',
      'nav.support': 'Support',
      'nav.packages': 'Packages',
      'nav.process': 'Process',
      'nav.faq': 'FAQ',
      'nav.contact': 'Contact',
      'nav.cta': 'Inquire',
      'hero.status': 'Available for web & automation projects in HCMC',
      'hero.title': 'Websites and automation tools built to run real operations.',
      'hero.lead': 'I build e-commerce storefronts, booking platforms, internal dashboards, and AI-assisted automation tools — clean, practical, custom-quoted, and supported after handover.',
      'hero.bio': 'Building web products and automation tools.',
      'hero.ctaPrimary': 'Discuss your project',
      'hero.ctaSecondary': 'View projects',
      'hero.meta1Label': 'Engagement',
      'hero.meta1Val': 'Direct collaboration, custom quotes',
      'hero.meta2Label': 'Location',
      'hero.meta2Val': 'Ho Chi Minh City & remote',
      'hero.ariaPreview': 'Project preview',
      'hero.ariaZoom': 'Enlarge preview screenshot',
      'hero.zoomHint': 'Enlarge',
      'hero.previewHotelDesc': 'Hotel booking, reservation lookup & staff console',
      'hero.previewMealDesc': 'Food store with smart fridge recommender & AI chef',
      'hero.previewPosterDesc': 'Telegram bot, Gemini AI & Playwright Chrome',
      'hero.countPhotos': '{n} shots',
      'hero.countFlow': '4 steps',
      'stage.poster.n1': 'Telegram Bot',
      'stage.poster.d1': 'Upload photos & approve remotely',
      'stage.poster.n2': 'Gemini AI',
      'stage.poster.d2': 'Drafts VI & EN captions',
      'stage.poster.n3': 'Image Prep',
      'stage.poster.d3': 'Sanitize & clean temp media',
      'stage.poster.n4': 'Playwright Chrome',
      'stage.poster.d4': 'Groups & Marketplace posting',
      'stage.poster.cta': 'Inspect workflow details',
      'profile.aria': 'Background and stack',
      'profile.p1Label': 'Background',
      'profile.p1Val': 'IT student with operations experience',
      'profile.p1Desc': 'Studying IT with hands-on experience in serviced apartments and rental real estate.',
      'profile.p2Label': 'Web & database',
      'profile.p2Desc': 'Storefronts, booking flows, JSON APIs, roles, and practical admin panels.',
      'profile.p3Label': 'Modern interfaces',
      'profile.p3Desc': 'Mobile-first responsive layouts, fluid interactions, and restrained motion.',
      'profile.p4Label': 'Automation & AI',
      'profile.p4Desc': 'Telegram bots, browser automation, Node.js/Express, and AI API integration.',
      'work.title': 'Selected projects',
      'work.subtitle': 'Recent web systems and automation tools built end to end. Select a thumbnail to switch views or click the main shot to enlarge.',
      'work.viewSource': 'View source on GitHub',
      'work.ariaStack': 'Tech stack',
      'work.hotel.kind': 'Booking & management website',
      'work.hotel.ariaZoom': 'Enlarge Grand Hotel Booking screenshot',
      'work.hotel.ariaThumbs': 'Choose Grand Hotel Booking screenshot',
      'work.hotel.cap0': 'Home page & availability search',
      'work.hotel.summary': 'A full hotel booking platform featuring customer-facing pages, online reservation lookup and cancellation, JSON API endpoints, and role-based Admin and Receptionist management.',
      'work.hotel.f1': '28 sample rooms across 7 categories with price, amenity filtering, and availability checks',
      'work.hotel.f2': 'Online booking flow with live cost, tax, service-fee calculation, and confirmation slip',
      'work.hotel.f3': 'Admin console for managing rooms, categories, bookings, and overview metrics',
      'work.hotel.f4': 'CSRF protection, PDO prepared statements, rate limiting, and Apache .htaccess hardening',
      'work.hotel.inquire': 'Ask about a similar site',
      'work.meal.kind': 'E-commerce & AI assistant',
      'work.meal.ariaZoom': 'Enlarge 9MEAL9LIFE screenshot',
      'work.meal.ariaThumbs': 'Choose 9MEAL9LIFE screenshot',
      'work.meal.cap0': '9MEAL9LIFE home page',
      'work.meal.summary': 'A fresh-food and quick-meal e-commerce platform combining an AI chef assistant (Groq / Gemini), ingredient-based meal suggestions, and a multi-module admin dashboard.',
      'work.meal.f1': '157 products across 8 categories with quick search, filtering, cart, wishlist, and vouchers',
      'work.meal.f2': 'Smart fridge tool recommending meal sets and listing missing ingredients to buy',
      'work.meal.f3': 'Recipe guides connected directly to one-click cart additions',
      'work.meal.f4': 'Admin views for products, orders, customers, articles, feedback, and AI logs',
      'work.meal.inquire': 'Ask about a similar site',
      'work.poster.kind': 'Internal automation tool',
      'work.poster.summary': 'An automation workflow that publishes rental listings to Facebook Groups and Marketplace through a Telegram Bot, reducing repetitive daily posting work.',
      'work.poster.flowTitle': 'Actual workflow',
      'work.poster.privateBadge': 'Private codebase',
      'work.poster.s1Title': 'Send photos & details on Telegram',
      'work.poster.s1Desc': 'Restricted to the authorized user ID for remote control and post approval.',
      'work.poster.s2Title': 'Gemini AI drafts captions',
      'work.poster.s2Desc': 'Generates Vietnamese and English versions following custom formatting rules.',
      'work.poster.s3Title': 'Image preparation & cleanup',
      'work.poster.s3Desc': 'Processes photos before upload and clears temporary media automatically.',
      'work.poster.s4Title': 'Post to groups & Marketplace',
      'work.poster.s4Desc': 'Publishes to target groups through a dedicated Chrome browser profile.',
      'work.poster.demoNote': 'A screen-recorded demo video is shared privately upon request.',
      'work.poster.f1': 'Controlled via Telegram with target group selection and approval before posting',
      'work.poster.f2': 'Scans and organizes joined groups by area',
      'work.poster.f3': 'Creates both Vietnamese group posts and English Marketplace listings',
      'work.poster.f4': 'One-click Windows launchers for day-to-day operation',
      'work.poster.requestDemo': 'Request a demo',
      'services.title': 'Services',
      'services.subtitle': 'Every engagement is scoped around what you actually need, without bloated features you will never use.',
      'services.choose': 'Select this service',
      'services.s1.title': 'Business & e-commerce websites',
      'services.s1.desc': 'For shops, independent sellers, and small businesses needing a clear web presence or an online store.',
      'services.s1.i1': 'Landing pages for ad campaigns or service showcases',
      'services.s1.i2': 'Online stores with filters, shopping cart, and checkout',
      'services.s1.i3': 'Vouchers, order tracking, and customer management',
      'services.s1.i4': 'Admin panel to update products, pricing, and images',
      'services.s2.title': 'Booking & internal management systems',
      'services.s2.desc': 'Built for hotels, serviced apartments, clinics, spas, or teams that need structured operational dashboards.',
      'services.s2.i1': 'Listing pages with category, amenity, and price filters',
      'services.s2.i2': 'Booking forms, reservations, and status lookup',
      'services.s2.i3': 'Role-based permissions for admins and staff',
      'services.s2.i4': 'Overview dashboards for daily operations',
      'services.s3.title': 'Automation tools & AI integration',
      'services.s3.desc': 'Replace repetitive manual tasks with focused tools tailored to your daily workflow.',
      'services.s3.i1': 'Telegram bots for remote commands and automated alerts',
      'services.s3.i2': 'Publishing assistants, image processing, and data scripts',
      'services.s3.i3': 'Gemini / Groq API integration for drafting or Q&A',
      'services.s3.i4': 'Packaged Windows launchers for non-technical users',
      'services.s4.title': 'Upgrades, bug fixes & optimization',
      'services.s4.desc': 'Support for existing PHP/MySQL, React, or JavaScript websites that need fixes, mobile polish, or new features.',
      'services.s4.i1': 'Debug functional, database, and layout issues',
      'services.s4.i2': 'Improve mobile responsiveness across screen sizes',
      'services.s4.i3': 'Speed up page loads and optimize heavy assets',
      'services.s4.i4': 'Baseline security reviews (SQLi, CSRF, access control)',
      'support.title': 'Support & commitments',
      'support.subtitle': 'Delivering files is only half the job — making sure you can run and rely on them matters just as much.',
      'support.c1.title': 'Practical scoping first',
      'support.c1.desc': 'Clarify business goals before recommending features so you do not pay for unnecessary complexity.',
      'support.c2.title': 'Mobile & desktop ready',
      'support.c2.desc': 'Checked across common screen sizes so visitors can read clearly and complete actions smoothly.',
      'support.c3.title': 'Domain & hosting setup',
      'support.c3.desc': 'Guidance on registering your own domain/hosting and deploying the website live.',
      'support.c4.title': 'Full source handover',
      'support.c4.desc': 'Clean transfer of source code, database files, and admin access upon completion.',
      'support.c5.title': 'Guides & post-launch support',
      'support.c5.desc': 'Usage walkthroughs plus technical bug-fix support based on the agreed project terms.',
      'support.c6.title': 'Clear scope & data care',
      'support.c6.desc': 'Written agreement on deliverables, timeline, and budget upfront, with careful handling of credentials.',
      'packages.title': 'Engagement tiers',
      'packages.subtitle': 'Pricing depends on page count, features, and customization. Share a brief outline to receive a clear quote and timeline.',
      'packages.quote': 'Custom quote',
      'packages.popular': 'Popular',
      'packages.cta': 'Request a quote',
      'packages.p1.name': 'Essential',
      'packages.p1.fit': 'Suited for landing pages, personal sites, or compact business showcases.',
      'packages.p1.f1': 'Clean responsive layout for mobile and desktop',
      'packages.p1.f2': 'Service details, image gallery, and direct Zalo/Email actions',
      'packages.p1.f3': 'Fast loading and social sharing metadata',
      'packages.p1.f4': 'Live deployment support and basic content guidance',
      'packages.p2.name': 'Standard',
      'packages.p2.fit': 'Suited for online stores, booking sites, or services with an admin panel.',
      'packages.p2.f1': 'Customer storefront, search, filtering, and booking or checkout flow',
      'packages.p2.f2': 'Admin panel to manage items, pricing, and orders',
      'packages.p2.f3': 'User roles and baseline form/API security',
      'packages.p2.f4': 'Full source, database, and operator walkthrough',
      'packages.p3.name': 'Custom',
      'packages.p3.fit': 'Suited for automation tools, AI workflows, or bespoke internal systems.',
      'packages.p3.f1': 'Workflow review and custom technical design',
      'packages.p3.f2': 'Telegram bots, browser automation, or data utilities',
      'packages.p3.f3': 'Third-party API integration (AI, email, payments)',
      'packages.p3.f4': 'Setup, real-world testing, and adjustment support',
      'process.title': 'How we work',
      'process.subtitle': 'Clear milestones so you can review progress early before final handover.',
      'process.s1.title': 'Discovery',
      'process.s1.desc': 'Review your goal, reference sites, required features, and target timeline.',
      'process.s2.title': 'Scope & quote',
      'process.s2.desc': 'Confirm deliverables, revision rounds, schedule, quote, and agreed deposit.',
      'process.s3.title': 'Working demo',
      'process.s3.desc': 'Build the interface and core flows for early review and feedback.',
      'process.s4.title': 'Refinement & QA',
      'process.s4.desc': 'Apply revisions, test on desktop and mobile, and resolve bugs.',
      'process.s5.title': 'Handover & support',
      'process.s5.desc': 'Deploy live, transfer source and docs, and stay available per agreed terms.',
      'faq.title': 'Frequently asked questions',
      'faq.subtitle': 'Common questions before starting a website or automation project.',
      'faq.nudge': 'Have another question? Send a message',
      'faq.q1.q': 'What if I do not have a domain or hosting yet?',
      'faq.q1.a': 'No problem. I can recommend suitable domain and hosting options registered under your own name, then handle setup and deployment.',
      'faq.q2.q': 'How are pricing and payment structured?',
      'faq.q2.a': 'Every project receives a custom quote based on actual scope. Typically an agreed deposit kicks off the work, and the balance is settled once the demo is approved and ready for handover.',
      'faq.q3.q': 'How long does a project usually take?',
      'faq.q3.a': 'It depends on complexity — a landing page moves faster than a full e-commerce, booking platform, or custom automation tool. We lock a realistic timeline before starting.',
      'faq.q4.q': 'Can I add new features after launch?',
      'faq.q4.a': 'Yes. Code is structured for future updates. Any feature outside the original agreed scope is quoted clearly upfront before work begins.',
      'faq.q5.q': 'Can I manage content without technical skills?',
      'faq.q5.a': 'For projects with an admin panel, you can update products, rooms, pricing, and orders directly through the web interface. Handover always includes a practical walkthrough.',
      'faq.q6.q': 'Is bug-fix support included after handover?',
      'faq.q6.a': 'Yes. The warranty period and post-launch support terms are agreed clearly when confirming the project scope.',
      'contact.title': 'Start a conversation',
      'contact.lead': 'Reach out directly via Zalo, Email, or Facebook, or use the quick brief builder to draft a ready-to-send message.',
      'contact.zaloLabel': 'Zalo / Phone',
      'contact.locationLabel': 'Location',
      'contact.locationVal': 'Ho Chi Minh City, Vietnam',
      'contact.copyPhone': 'Copy phone number',
      'contact.copyEmail': 'Copy email address',
      'form.title': 'Quick project brief',
      'form.nameLabel': 'Your name',
      'form.namePlaceholder': 'e.g. Alex / Minh',
      'form.serviceLabel': 'Service needed',
      'form.optEcommerce': 'Business & e-commerce website',
      'form.optBooking': 'Booking & internal management system',
      'form.optAutomation': 'Automation tool & AI integration',
      'form.optMaintenance': 'Upgrades, bug fixes & optimization',
      'form.optOther': 'Something else',
      'form.packageLabel': 'Reference tier',
      'form.pkgUnsure': 'Help me choose the right tier',
      'form.pkgBasic': 'Essential (custom quote)',
      'form.pkgStandard': 'Standard (custom quote)',
      'form.pkgCustom': 'Custom (custom quote)',
      'form.noteLabel': 'Short project note',
      'form.notePlaceholder': 'Your business, needed features, or any reference links...',
      'form.previewToggle': 'Preview message text',
      'form.sendZalo': 'Copy & open Zalo',
      'form.sendEmail': 'Send via Email',
      'form.copyOnly': 'Copy message',
      'form.copiedBtn': 'Copied',
      'form.hint': 'Your message is composed locally in the browser and is not stored on any server.',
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

  let currentLang = 'vi';
  let activePreviewKey = 'hotel';
  let activePosterStep = 0;
  let activeProjectIndex = { hotel: 0, meal: 0 };
  let lbProject = 'hotel';
  let lbIndex = 0;
  let lastTriggerEl = null;
  let toastTimer = null;
  let copyBtnTimer = null;
  let highlightTimer = null;
  let activeNavLink = null;
  let lastNavFocused = null;
  let scrollLockCount = 0;
  let savedBodyOverflow = '';
  let savedBodyPadRight = '';
  let lbDidDrag = false;
  let lbIsOpen = false;
  let lbOpenRaf = 0;
  let drawerIsOpen = false;
  let drawerOpenRaf = 0;
  const chipTimers = new WeakMap();

  function lockBodyScroll() {
    if (scrollLockCount === 0) {
      savedBodyOverflow = document.body.style.overflow;
      savedBodyPadRight = document.body.style.paddingRight;
      const scrollbarW = window.innerWidth - document.documentElement.clientWidth;
      if (scrollbarW > 0) {
        document.body.style.paddingRight = `${scrollbarW}px`;
      }
      document.body.style.overflow = 'hidden';
    }
    scrollLockCount += 1;
  }

  function unlockBodyScroll() {
    if (scrollLockCount === 0) return;
    scrollLockCount -= 1;
    if (scrollLockCount === 0) {
      document.body.style.overflow = savedBodyOverflow;
      document.body.style.paddingRight = savedBodyPadRight;
    }
  }

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.vi[key] || key;
  }

  /* ========================================================================
     1. Segmented Sliding Pill Switcher
     ======================================================================== */
  function positionSegPill(control) {
    if (!control) return;
    const pill = $('.seg-pill', control);
    const activeBtn = $('.seg-btn.is-active', control);
    if (!pill || !activeBtn) return;
    const width = activeBtn.offsetWidth;
    const left = activeBtn.offsetLeft;
    if (width === 0) return;
    pill.style.width = `${width}px`;
    pill.style.transform = `translate3d(${left}px, 0, 0)`;
  }

  function refreshAllSegPills() {
    $$('.seg-control').forEach(positionSegPill);
  }

  /* ========================================================================
     2. Language Switching (VI / EN)
     ======================================================================== */
  function applyLanguage(lang, persist = true) {
    currentLang = lang === 'en' ? 'en' : 'vi';
    document.documentElement.lang = currentLang;
    document.title = t('meta.title');
    const metaDesc = $('#meta-description');
    if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));

    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[currentLang][key] != null) el.textContent = I18N[currentLang][key];
    });

    $$('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (I18N[currentLang][key] != null) el.setAttribute('placeholder', I18N[currentLang][key]);
    });

    $$('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (I18N[currentLang][key] != null) el.setAttribute('aria-label', I18N[currentLang][key]);
    });

    $$('.lang-switch .seg-btn').forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Update project captions, thumbnail labels & active screenshot alt text
    ['hotel', 'meal'].forEach((key) => {
      const g = GALLERIES[key];
      const idx = activeProjectIndex[key] || 0;
      const shot = g.images[idx];
      const img = $(`#${key}-active-img`);
      const cap = $(`#${key}-shot-caption`);
      if (img) img.alt = `${shot[currentLang]} — ${g.title}`;
      if (cap) cap.textContent = shot[currentLang];

      $$(`[data-switch-project="${key}"]`).forEach((btn) => {
        const i = Number(btn.dataset.switchIndex);
        const s = g.images[i];
        if (!s) return;
        btn.setAttribute('aria-label', s[currentLang]);
        const tImg = $('img', btn);
        if (tImg) tImg.alt = `${s[currentLang]} — ${g.title}`;
      });
    });

    updateStage(activePreviewKey, true);
    renderPosterStep(activePosterStep, true);
    updateBriefPreview();

    if (!$('#lightbox').hidden) {
      renderLightbox();
    } else {
      const g = GALLERIES[lbProject];
      const s = g && g.images[lbIndex];
      const cap = $('#lightbox-caption');
      if (s && cap) cap.textContent = `${g.title} — ${s[currentLang]}`;
    }

    const activeCopyBtn = $('#btn-copy');
    const activeCopyLabel = $('#btn-copy-label');
    if (activeCopyBtn && activeCopyLabel && activeCopyBtn.classList.contains('is-copied')) {
      activeCopyLabel.textContent = t('form.copiedBtn');
    }

    requestAnimationFrame(() => {
      refreshAllSegPills();
      moveNavPill(activeNavLink);
    });

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, currentLang);
      } catch {}
    }
  }

  /* ========================================================================
     3. Hero Stage Switcher (Grand Hotel / 9MEAL9LIFE / FB Poster)
     ======================================================================== */
  function updateStage(key, instant = false) {
    activePreviewKey = ['hotel', 'meal', 'poster'].includes(key) ? key : 'hotel';

    $$('.stage-tabs .seg-btn').forEach((tab) => {
      const active = tab.dataset.preview === activePreviewKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.setAttribute('tabindex', active ? '0' : '-1');
      if (active) {
        const panel = $('#stage-body-panel');
        if (panel && tab.id) panel.setAttribute('aria-labelledby', tab.id);
      }
    });
    positionSegPill($('.stage-tabs'));

    const viewport = $('#stage-open');
    const stageImg = $('#stage-img');
    const stageZoomBtn = $('#stage-zoom-btn');
    const posterPreview = $('#stage-poster-preview');
    const titleEl = $('#stage-title');
    const descEl = $('#stage-desc');
    const countEl = $('#stage-count');

    if (activePreviewKey === 'poster') {
      viewport.hidden = true;
      if (stageZoomBtn) stageZoomBtn.hidden = true;
      posterPreview.hidden = false;
      titleEl.textContent = 'FB Room Poster';
      descEl.textContent = t('hero.previewPosterDesc');
      countEl.textContent = t('hero.countFlow');
      return;
    }

    const g = GALLERIES[activePreviewKey];
    const shot = g.images[0];
    posterPreview.hidden = true;
    viewport.hidden = false;
    if (stageZoomBtn) stageZoomBtn.hidden = false;
    titleEl.textContent = g.title;
    descEl.textContent = t(activePreviewKey === 'hotel' ? 'hero.previewHotelDesc' : 'hero.previewMealDesc');
    countEl.textContent = t('hero.countPhotos').replace('{n}', String(g.images.length));

    if (instant || prefersReducedMotion || stageImg.getAttribute('src') === shot.src) {
      stageImg.src = shot.src;
      stageImg.alt = `${g.title} — ${shot[currentLang]}`;
      stageImg.classList.remove('is-swapping');
      return;
    }

    stageImg.classList.add('is-swapping');
    setTimeout(() => {
      stageImg.src = shot.src;
      stageImg.alt = `${g.title} — ${shot[currentLang]}`;
      if (stageImg.complete) {
        stageImg.classList.remove('is-swapping');
      } else {
        stageImg.addEventListener('load', () => stageImg.classList.remove('is-swapping'), { once: true });
      }
    }, 110);
  }

  /* ========================================================================
     4. Project Gallery Switcher
     ======================================================================== */
  function switchProjectShot(key, idx) {
    const g = GALLERIES[key];
    if (!g || !g.images[idx]) return;
    activeProjectIndex[key] = idx;
    const shot = g.images[idx];
    const img = $(`#${key}-active-img`);
    const counter = $(`#${key}-counter`);
    const cap = $(`#${key}-shot-caption`);
    const mainBtns = $$(`[data-lightbox-project="${key}"]`);
    mainBtns.forEach((b) => {
      b.dataset.lightboxIndex = String(idx);
    });
    if (counter) counter.textContent = `${idx + 1} / ${g.images.length}`;
    if (cap) cap.textContent = shot[currentLang];

    $$(`[data-switch-project="${key}"]`).forEach((b) => {
      const active = Number(b.dataset.switchIndex) === idx;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
      if (active && window.innerWidth <= 768) {
        const strip = b.closest('.thumb-strip');
        if (strip) {
          const targetLeft = b.offsetLeft - (strip.clientWidth - b.offsetWidth) / 2;
          strip.scrollTo({ left: Math.max(0, targetLeft), behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      }
    });

    if (!img) return;
    if (prefersReducedMotion || img.getAttribute('src') === shot.src) {
      img.src = shot.src;
      img.alt = `${shot[currentLang]} — ${g.title}`;
      return;
    }

    img.classList.add('is-swapping');
    setTimeout(() => {
      img.src = shot.src;
      img.alt = `${shot[currentLang]} — ${g.title}`;
      if (img.complete) {
        img.classList.remove('is-swapping');
      } else {
        img.addEventListener('load', () => img.classList.remove('is-swapping'), { once: true });
      }
    }, 100);
  }

  /* ========================================================================
     5. FB Room Poster Interactive Workflow Stepper
     ======================================================================== */
  function renderPosterStep(idx, instant = false) {
    const list = POSTER_DETAILS[currentLang] || POSTER_DETAILS.vi;
    const safeIdx = Math.max(0, Math.min(idx, list.length - 1));
    activePosterStep = safeIdx;

    $$('[data-wf-step]').forEach((btn) => {
      const active = Number(btn.dataset.wfStep) === safeIdx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const box = $('#wf-detail');
    const label = $('#wf-detail-label');
    const text = $('#wf-detail-text');
    if (!box || !label || !text) return;

    const apply = () => {
      label.textContent = list[safeIdx].label;
      text.textContent = list[safeIdx].text;
      box.classList.remove('is-updating');
    };

    if (instant || prefersReducedMotion) {
      apply();
      return;
    }

    box.classList.add('is-updating');
    setTimeout(apply, 90);
  }

  /* ========================================================================
     6. Scroll Progress Hairline & Floating Header State
     ======================================================================== */
  function initScrollChrome() {
    const bar = $('#scroll-progress');
    const header = $('#site-header');
    const heroStage = $('#hero-stage');
    const heroSection = $('#top');
    let ticking = false;

    function update() {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      if (bar) {
        bar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollTop / maxScroll)).toFixed(4)})`;
      }
      if (header) {
        header.classList.toggle('is-scrolled', scrollTop > 24);
      }
      // Subtle desktop scroll depth on hero showcase (never override boot arrival animation)
      if (!prefersReducedMotion && supportsFineHover && heroStage && heroSection && window.innerWidth > 1024) {
        const limit = heroSection.offsetHeight + 120;
        if (scrollTop > 2 && scrollTop <= limit) {
          const shift = Math.min(36, scrollTop * 0.08);
          heroStage.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        } else if (heroStage.style.transform) {
          heroStage.style.transform = '';
        }
      } else if (heroStage && heroStage.style.transform) {
        heroStage.style.transform = '';
      }
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  /* ========================================================================
     7. Morphing Active Nav Pill + Scroll-Spy
     ======================================================================== */
  const nav = $('#site-nav');
  const navPill = $('#nav-morph-pill');
  const navLinks = $$('a[data-nav-id]', nav);

  function moveNavPill(el) {
    if (!navPill || !nav) return;
    if (!el || window.innerWidth <= 900) {
      navPill.classList.remove('is-visible');
      return;
    }
    const left = el.offsetLeft;
    const width = el.offsetWidth;
    const height = el.offsetHeight;
    if (width === 0) return;
    navPill.style.width = `${width}px`;
    navPill.style.height = `${height}px`;
    navPill.style.transform = `translate3d(${left}px, ${el.offsetTop}px, 0)`;
    navPill.classList.add('is-visible');
  }

  function setActiveNavById(id) {
    activeNavLink = navLinks.find((a) => a.dataset.navId === id) || null;
    navLinks.forEach((a) => a.classList.toggle('is-active', a === activeNavLink));
    moveNavPill(activeNavLink);
  }

  function initNavMorphAndSpy() {
    if (!nav || navLinks.length === 0) return;

    navLinks.forEach((link) => {
      link.addEventListener('mouseenter', () => moveNavPill(link));
      link.addEventListener('focus', () => moveNavPill(link));
    });

    nav.addEventListener('mouseleave', () => moveNavPill(activeNavLink));

    const sectionIds = navLinks.map((a) => a.dataset.navId);
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    if ('IntersectionObserver' in window) {
      const visibleMap = new Map();
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              visibleMap.set(entry.target.id, entry.intersectionRatio);
            } else {
              visibleMap.delete(entry.target.id);
            }
          });
          if (window.scrollY < 260) {
            setActiveNavById(null);
            return;
          }
          let bestId = null;
          let bestRatio = 0;
          visibleMap.forEach((ratio, id) => {
            if (ratio >= bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          });
          if (bestId) setActiveNavById(bestId);
        },
        { rootMargin: '-25% 0px -50% 0px', threshold: [0, 0.15, 0.35, 0.6] }
      );
      sections.forEach((s) => spy.observe(s));
    }

    window.addEventListener(
      'scroll',
      () => {
        if (window.scrollY < 220 && activeNavLink) setActiveNavById(null);
      },
      { passive: true }
    );
  }

  /* ========================================================================
     8. Ambient Spotlight Glow, 3D Hero Tilt & Subtle Magnetic CTAs
     ======================================================================== */
  function initPointerPolish() {
    if (prefersReducedMotion || !supportsFineHover) return;

    $$('[data-spotlight]').forEach((el) => {
      let ticking = false;
      let lx = 0;
      let ly = 0;
      el.addEventListener('mouseenter', () => el.classList.add('is-spot-active'));
      el.addEventListener('mousemove', (e) => {
        lx = e.clientX;
        ly = e.clientY;
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const r = el.getBoundingClientRect();
          el.style.setProperty('--spot-x', `${(lx - r.left).toFixed(1)}px`);
          el.style.setProperty('--spot-y', `${(ly - r.top).toFixed(1)}px`);
          ticking = false;
        });
      });
      el.addEventListener('mouseleave', () => el.classList.remove('is-spot-active'));
    });

    const stageFrame = $('#stage-frame');
    if (stageFrame) {
      let ticking = false;
      let lx = 0;
      let ly = 0;
      stageFrame.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 1024) return;
        lx = e.clientX;
        ly = e.clientY;
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const r = stageFrame.getBoundingClientRect();
          if (r.width > 0 && r.height > 0) {
            const dx = (lx - r.left) / r.width - 0.5;
            const dy = (ly - r.top) / r.height - 0.5;
            stageFrame.style.transform = `perspective(1200px) rotateX(${(-dy * 4).toFixed(2)}deg) rotateY(${(dx * 4).toFixed(2)}deg)`;
          }
          ticking = false;
        });
      });
      stageFrame.addEventListener('mouseleave', () => {
        stageFrame.style.transform = '';
      });
    }

    $$('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
        const cx = Math.max(-5, Math.min(5, dx));
        const cy = Math.max(-4, Math.min(4, dy));
        btn.classList.add('is-magnetic');
        btn.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.classList.remove('is-magnetic');
        btn.style.transform = '';
      });
    });
  }

  /* ========================================================================
     9. Scroll Reveal & Process Rail Fill (never stuck hidden)
     ======================================================================== */
  function initScrollReveals() {
    const items = $$('[data-reveal]');
    const rail = $('#process-rail-wrap');

    const revealAllFallback = () => {
      items.forEach((el) => el.classList.add('is-inview'));
      if (rail) rail.classList.add('is-progress');
    };

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealAllFallback();
      return;
    }

    // Stagger index inside each [data-reveal-group]
    $$('[data-reveal-group]').forEach((group) => {
      $$('[data-reveal]', group).forEach((el, i) => {
        el.style.transitionDelay = `${Math.min(i * 55, 280)}ms`;
      });
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    items.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.96) {
        el.classList.add('is-inview');
      } else {
        io.observe(el);
      }
    });

    if (rail) {
      const railIo = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            rail.classList.add('is-progress');
            railIo.disconnect();
          }
        },
        { threshold: 0.25 }
      );
      railIo.observe(rail);
    }

    // Safety sweep: ensure anything scrolled past or delayed is always visible
    let sweepTimer = null;
    window.addEventListener(
      'scroll',
      () => {
        clearTimeout(sweepTimer);
        sweepTimer = setTimeout(() => {
          items.forEach((el) => {
            if (!el.classList.contains('is-inview')) {
              const r = el.getBoundingClientRect();
              if (r.top < window.innerHeight * 1.05) el.classList.add('is-inview');
            }
          });
        }, 160);
      },
      { passive: true }
    );
  }

  /* ========================================================================
     10. Accessible Smooth CSS Grid Accordion (FAQ)
     ======================================================================== */
  function initAccordion() {
    const triggers = $$('#faq-accordion .acc-trigger');
    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.acc-item');
        if (!item) return;
        const willOpen = !item.classList.contains('is-open');
        item.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', String(willOpen));
      });
    });
  }

  /* ========================================================================
     11. Elastic Swipeable Lightbox (Pointer Events + Rubber-band + Velocity)
     ======================================================================== */
  const lb = $('#lightbox');
  const lbStage = $('#lightbox-stage');
  const lbImg = $('#lightbox-img');
  const lbDots = $('#lb-dots');
  let lbCloseTimer = null;

  function rubberband(overshoot, dim, c = 0.55) {
    return (overshoot * dim * c) / (dim + c * Math.abs(overshoot));
  }

  function projectMomentum(velocityPxPerSec, decel = 0.996) {
    return ((velocityPxPerSec / 1000) * decel) / (1 - decel);
  }

  function getLightboxFocusable() {
    return $$('button:not([disabled])', lb).filter((el) => el.offsetParent !== null);
  }

  function openLightbox(projectKey, index, trigger) {
    if (!GALLERIES[projectKey]) return;
    lbProject = projectKey;
    lbIndex = Math.max(0, Math.min(index, GALLERIES[projectKey].images.length - 1));
    lastTriggerEl = trigger || document.activeElement;
    clearTimeout(lbCloseTimer);
    cancelAnimationFrame(lbOpenRaf);
    hideToast();
    renderLightbox();
    if (!lbIsOpen) {
      lbIsOpen = true;
      lockBodyScroll();
    }
    lb.hidden = false;
    lbOpenRaf = requestAnimationFrame(() => {
      if (!lbIsOpen) return;
      lb.classList.add('is-open');
      $('#lightbox-close').focus();
    });
  }

  function renderLightbox() {
    const g = GALLERIES[lbProject];
    const shot = g.images[lbIndex];
    lbImg.style.transform = '';
    lbImg.src = shot.src;
    lbImg.alt = `${g.title} — ${shot[currentLang]}`;
    $('#lightbox-caption').textContent = `${g.title} — ${shot[currentLang]}`;
    $('#lightbox-counter').textContent = `${lbIndex + 1} / ${g.images.length}`;

    if (lbDots) {
      lbDots.innerHTML = '';
      g.images.forEach((s, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `lb-dot${i === lbIndex ? ' is-active' : ''}`;
        dot.setAttribute('aria-label', `${i + 1}: ${s[currentLang]}`);
        if (i === lbIndex) dot.setAttribute('aria-current', 'true');
        dot.addEventListener('click', () => {
          lbIndex = i;
          renderLightbox();
        });
        lbDots.appendChild(dot);
      });
    }
  }

  function closeLightbox() {
    if (!lbIsOpen) return;
    lbIsOpen = false;
    cancelAnimationFrame(lbOpenRaf);
    lb.classList.remove('is-open');
    unlockBodyScroll();
    const restoreTarget = lastTriggerEl;
    lbCloseTimer = setTimeout(() => {
      lb.hidden = true;
      if (restoreTarget && typeof restoreTarget.focus === 'function') restoreTarget.focus();
    }, prefersReducedMotion ? 0 : 220);
  }

  function stepLightbox(delta) {
    const len = GALLERIES[lbProject].images.length;
    lbIndex = (lbIndex + delta + len) % len;
    renderLightbox();
  }

  function initLightboxSwipe() {
    if (!lbStage || !lbImg) return;
    let activeId = null;
    let startX = 0;
    let startY = 0;
    let dragging = false;
    let lockedAxis = null;
    let history = [];

    lbStage.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      activeId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      dragging = false;
      lbDidDrag = false;
      lockedAxis = null;
      history = [{ x: e.clientX, t: performance.now() }];
      try {
        lbStage.setPointerCapture(e.pointerId);
      } catch {}
    });

    lbStage.addEventListener('pointermove', (e) => {
      if (e.pointerId !== activeId) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!lockedAxis) {
        if (Math.hypot(dx, dy) < 10) return;
        lockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
        if (lockedAxis === 'y') return;
        dragging = true;
        lbDidDrag = true;
        lbImg.classList.add('is-dragging');
      }
      if (lockedAxis !== 'x') return;

      const len = GALLERIES[lbProject].images.length;
      const atStart = lbIndex === 0 && dx > 0;
      const atEnd = lbIndex === len - 1 && dx < 0;
      const displayX = atStart || atEnd ? rubberband(dx, lbStage.clientWidth || 360) : dx;
      lbImg.style.transform = `translate3d(${displayX.toFixed(1)}px, 0, 0)`;

      const now = performance.now();
      history.push({ x: e.clientX, t: now });
      if (history.length > 5) history.shift();
    });

    const endDrag = (e) => {
      if (e.pointerId !== activeId) return;
      activeId = null;
      if (!dragging) return;
      dragging = false;
      lbImg.classList.remove('is-dragging');

      const dx = e.clientX - startX;
      let vx = 0;
      if (history.length >= 2) {
        const first = history[0];
        const last = history[history.length - 1];
        const dt = (last.t - first.t) / 1000;
        if (dt > 0.008) vx = (last.x - first.x) / dt;
      }

      const projected = dx + projectMomentum(vx, 0.996);
      const len = GALLERIES[lbProject].images.length;
      const threshold = Math.min(110, (lbStage.clientWidth || 360) * 0.24);

      if (projected < -threshold && lbIndex < len - 1) {
        stepLightbox(1);
      } else if (projected > threshold && lbIndex > 0) {
        stepLightbox(-1);
      } else {
        lbImg.style.transform = 'translate3d(0, 0, 0)';
      }
      setTimeout(() => {
        lbDidDrag = false;
      }, 60);
    };

    lbStage.addEventListener('pointerup', endDrag);
    lbStage.addEventListener('pointercancel', endDrag);
  }

  /* ========================================================================
     12. Mobile Drawer
     ======================================================================== */
  const menuToggle = $('#menu-toggle');
  const drawer = $('#mobile-drawer');
  const drawerScrim = $('#drawer-scrim');
  let drawerCloseTimer = null;

  function getDrawerFocusable() {
    return $$('a[href], button:not([disabled])', drawer).filter((el) => el.offsetParent !== null);
  }

  function openDrawer() {
    clearTimeout(drawerCloseTimer);
    cancelAnimationFrame(drawerOpenRaf);
    lastNavFocused = document.activeElement;
    if (!drawerIsOpen) {
      drawerIsOpen = true;
      lockBodyScroll();
    }
    drawer.hidden = false;
    drawerScrim.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    drawerOpenRaf = requestAnimationFrame(() => {
      if (!drawerIsOpen) return;
      drawer.classList.add('is-open');
      drawerScrim.classList.add('is-open');
      $('#drawer-close').focus();
    });
  }

  function closeDrawer(restoreFocus = true) {
    if (!drawerIsOpen) return;
    drawerIsOpen = false;
    cancelAnimationFrame(drawerOpenRaf);
    drawer.classList.remove('is-open');
    drawerScrim.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    unlockBodyScroll();
    drawerCloseTimer = setTimeout(() => {
      drawer.hidden = true;
      drawerScrim.hidden = true;
      if (restoreFocus && lastNavFocused && typeof lastNavFocused.focus === 'function') {
        lastNavFocused.focus();
      }
    }, prefersReducedMotion ? 0 : 280);
  }

  /* ========================================================================
     13. Dynamic Island Toast & Brief Builder
     ======================================================================== */
  function hideToast() {
    const toast = $('#toast');
    if (!toast) return;
    clearTimeout(toastTimer);
    toast.classList.remove('is-visible');
  }

  function showToast(msg) {
    const toast = $('#toast');
    const txt = $('#toast-text');
    if (!toast || !txt) return;
    txt.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3200);
  }

  function buildBriefText() {
    const name = $('#f-name').value.trim();
    const serviceSel = $('#f-service');
    const pkgSel = $('#f-package');
    const note = $('#f-note').value.trim();
    const serviceLabel = serviceSel.options[serviceSel.selectedIndex].text;
    const pkgLabel = pkgSel.options[pkgSel.selectedIndex].text;

    if (currentLang === 'en') {
      return [
        'Hi Jun Bùi, I would like to discuss a project.',
        name ? `Name: ${name}` : null,
        `Service: ${serviceLabel}`,
        `Package: ${pkgLabel}`,
        note ? `Details: ${note}` : null,
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      'Chào Jun Bùi, mình muốn trao đổi về nhu cầu làm dự án.',
      name ? `Tên: ${name}` : null,
      `Hạng mục: ${serviceLabel}`,
      `Gói tham khảo: ${pkgLabel}`,
      note ? `Mô tả: ${note}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  }

  function updateBriefPreview() {
    const pre = $('#brief-preview-text');
    if (pre) pre.textContent = buildBriefText();
    const noteEl = $('#f-note');
    const counter = $('#note-counter');
    if (noteEl && counter) {
      const len = noteEl.value.length;
      counter.textContent = `${len} / ${MAX_NOTE_LEN}`;
      counter.classList.toggle('is-near-limit', len >= MAX_NOTE_LEN - 60);
    }
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {}
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.top = '0';
    ta.style.left = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {}
    document.body.removeChild(ta);
    return ok;
  }

  function scrollToContactWith(opts = {}) {
    if (opts.service) $('#f-service').value = opts.service;
    if (opts.pkg) $('#f-package').value = opts.pkg;
    updateBriefPreview();
    const form = $('#brief-form');
    $('#contact').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    if (form) {
      clearTimeout(highlightTimer);
      form.classList.add('is-highlighted');
      highlightTimer = setTimeout(() => form.classList.remove('is-highlighted'), 1600);
    }
    setTimeout(() => $('#f-note').focus({ preventScroll: true }), prefersReducedMotion ? 50 : 480);
  }

  /* ========================================================================
     14. Event Bindings
     ======================================================================== */
  $$('.lang-switch .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  const stageTabBtns = $$('.stage-tabs .seg-btn');
  stageTabBtns.forEach((tab, idx) => {
    tab.addEventListener('click', () => updateStage(tab.dataset.preview));
    tab.addEventListener('keydown', (e) => {
      let nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % stageTabBtns.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + stageTabBtns.length) % stageTabBtns.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = stageTabBtns.length - 1;
      if (nextIdx === -1) return;
      e.preventDefault();
      stageTabBtns[nextIdx].focus();
      updateStage(stageTabBtns[nextIdx].dataset.preview);
    });
  });

  $('#stage-open').addEventListener('click', (e) => {
    if (activePreviewKey !== 'poster') openLightbox(activePreviewKey, 0, e.currentTarget);
  });
  const stageZoomBtn = $('#stage-zoom-btn');
  if (stageZoomBtn) {
    stageZoomBtn.addEventListener('click', (e) => {
      if (activePreviewKey !== 'poster') openLightbox(activePreviewKey, 0, e.currentTarget);
    });
  }

  $$('[data-switch-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchProjectShot(btn.dataset.switchProject, Number(btn.dataset.switchIndex));
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const key = btn.dataset.switchProject;
      const strip = $$(`[data-switch-project="${key}"]`);
      const cur = Number(btn.dataset.switchIndex);
      const next = (cur + (e.key === 'ArrowRight' ? 1 : -1) + strip.length) % strip.length;
      e.preventDefault();
      strip[next].focus();
      switchProjectShot(key, next);
    });
  });

  $$('[data-lightbox-project]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      openLightbox(btn.dataset.lightboxProject, Number(btn.dataset.lightboxIndex || 0), e.currentTarget);
    });
  });

  $$('[data-wf-step]').forEach((btn) => {
    btn.addEventListener('click', () => renderPosterStep(Number(btn.dataset.wfStep)));
  });

  $$('[data-select-service]').forEach((btn) => {
    btn.addEventListener('click', () => scrollToContactWith({ service: btn.dataset.selectService }));
  });

  $$('[data-select-package]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pkg = btn.dataset.selectPackage;
      const service = pkg === 'custom' ? 'automation' : pkg === 'standard' ? 'booking' : 'ecommerce';
      scrollToContactWith({ service, pkg });
    });
  });

  // Lightbox controls
  $('#lightbox-close').addEventListener('click', closeLightbox);
  $('#lightbox-prev').addEventListener('click', () => stepLightbox(-1));
  $('#lightbox-next').addEventListener('click', () => stepLightbox(1));
  lb.addEventListener('click', (e) => {
    if (lbDidDrag) {
      lbDidDrag = false;
      return;
    }
    if (e.target === lb || e.target === lbStage) closeLightbox();
  });

  // Mobile drawer controls
  menuToggle.addEventListener('click', () => {
    if (drawer.hidden) openDrawer();
    else closeDrawer();
  });
  $('#drawer-close').addEventListener('click', () => closeDrawer());
  drawerScrim.addEventListener('click', () => closeDrawer());
  $$('[data-drawer-link]').forEach((a) => {
    a.addEventListener('click', () => closeDrawer(false));
  });

  // Global keyboard shortcuts & focus trap inside lightbox
  document.addEventListener('keydown', (e) => {
    if (!lb.hidden) {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        stepLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        stepLightbox(1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        lbIndex = 0;
        renderLightbox();
      } else if (e.key === 'End') {
        e.preventDefault();
        lbIndex = GALLERIES[lbProject].images.length - 1;
        renderLightbox();
      } else if (e.key === 'Tab') {
        const focusables = getLightboxFocusable();
        if (focusables.length === 0) return;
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
      return;
    }

    if (!drawer.hidden) {
      if (e.key === 'Escape') {
        closeDrawer();
      } else if (e.key === 'Tab') {
        const focusables = getDrawerFocusable();
        if (focusables.length === 0) return;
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
    }
  });

  // Brief builder inputs & preview toggle
  ['#f-name', '#f-service', '#f-package', '#f-note'].forEach((sel) => {
    const el = $(sel);
    if (!el) return;
    el.addEventListener('input', updateBriefPreview);
    el.addEventListener('change', updateBriefPreview);
  });

  const previewToggle = $('#preview-toggle');
  const previewBox = $('#brief-preview');
  if (previewToggle && previewBox) {
    previewToggle.addEventListener('click', () => {
      const open = previewBox.classList.toggle('is-open');
      previewToggle.setAttribute('aria-expanded', String(open));
      if (open) updateBriefPreview();
    });
  }

  // Contact channel quick copy chips
  $$('[data-copy-value]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copyValue;
      const ok = await copyText(val);
      showToast(ok ? t('toast.copiedValue').replace('{val}', val) : t('toast.copyFail'));
      if (ok) {
        btn.classList.add('is-copied');
        const prevTimer = chipTimers.get(btn);
        if (prevTimer) clearTimeout(prevTimer);
        chipTimers.set(
          btn,
          setTimeout(() => btn.classList.remove('is-copied'), 2000)
        );
      }
    });
  });

  // Copy button with icon morph
  const copyBtn = $('#btn-copy');
  const copyLabel = $('#btn-copy-label');
  copyBtn.addEventListener('click', async () => {
    const ok = await copyText(buildBriefText());
    showToast(ok ? t('toast.copied') : t('toast.copyFail'));
    if (ok) {
      copyBtn.classList.add('is-copied');
      copyLabel.textContent = t('form.copiedBtn');
      clearTimeout(copyBtnTimer);
      copyBtnTimer = setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        copyLabel.textContent = t('form.copyOnly');
      }, 2200);
    }
  });

  // Zalo: trigger window.open synchronously inside click gesture to avoid popup blockers
  $('#btn-zalo').addEventListener('click', () => {
    const text = buildBriefText();
    const copyPromise = copyText(text);
    window.open(`https://zalo.me/${ZALO_PHONE}`, '_blank', 'noopener,noreferrer');
    copyPromise.then((ok) => {
      showToast(ok ? t('toast.zalo') : t('toast.copyFail'));
    });
  });

  $('#btn-email').addEventListener('click', () => {
    const subject = currentLang === 'en' ? 'Project inquiry — Jun Bùi' : 'Trao đổi nhu cầu dự án — Jun Bùi';
    const body = buildBriefText();
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  // Resize housekeeping
  let resizeTimer = null;
  window.addEventListener(
    'resize',
    () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        refreshAllSegPills();
        moveNavPill(activeNavLink);
        if (window.innerWidth > 900 && !drawer.hidden) closeDrawer(false);
      }, 90);
    },
    { passive: true }
  );

  // Boot
  $('#year').textContent = String(new Date().getFullYear());
  let savedLang = 'vi';
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === 'en' || v === 'vi') savedLang = v;
  } catch {}

  applyLanguage(savedLang, false);
  initScrollChrome();
  initNavMorphAndSpy();
  initPointerPolish();
  initScrollReveals();
  initAccordion();
  initLightboxSwipe();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      refreshAllSegPills();
      moveNavPill(activeNavLink);
    });
  }
})();
