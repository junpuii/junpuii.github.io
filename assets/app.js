(() => {
  'use strict';

  const STORAGE_KEY = 'junpuii_lang';
  const ZALO_PHONE = '0943786864';
  const CONTACT_EMAIL = 'junbui1809@gmail.com';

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

  const I18N = {
    vi: {
      'meta.title': 'Jun Bùi — Thiết kế Website & Công cụ Tự động hóa',
      'nav.skip': 'Bỏ qua đến nội dung chính',
      'nav.work': 'Dự án',
      'nav.services': 'Dịch vụ',
      'nav.support': 'Hỗ trợ',
      'nav.process': 'Quy trình',
      'nav.faq': 'Hỏi đáp',
      'nav.contact': 'Liên hệ',
      'hero.title': 'Thiết kế website và công cụ tự động hóa phục vụ công việc thật.',
      'hero.lead': 'Nhận xây dựng website bán hàng, đặt phòng, hệ thống quản trị và tool tự động hóa tích hợp AI theo đúng nhu cầu vận hành — gọn, dễ dùng và hỗ trợ đầy đủ sau bàn giao.',
      'hero.ctaPrimary': 'Nhắn trao đổi nhu cầu',
      'hero.ctaSecondary': 'Xem dự án thực tế',
      'hero.meta1Label': 'Hình thức',
      'hero.meta1Val': 'Làm việc trực tiếp, báo giá theo yêu cầu',
      'hero.meta2Label': 'Khu vực',
      'hero.meta2Val': 'TP. Hồ Chí Minh & từ xa toàn quốc',
      'hero.previewHotelDesc': 'Đặt phòng, tra cứu đơn & quản trị khách sạn',
      'hero.previewMealDesc': 'Cửa hàng thực phẩm & trợ lý Bếp Trưởng AI',
      'hero.zoomHint': 'Nhấn ảnh để phóng to',
      'work.title': 'Dự án thực tế',
      'work.subtitle': 'Một số sản phẩm web và công cụ tự động hóa đã xây dựng hoàn chỉnh. Nhấn vào từng ảnh để xem chi tiết giao diện.',
      'work.viewSource': 'Xem mã nguồn trên GitHub',
      'work.hotel.kind': 'Website đặt phòng & quản trị',
      'work.hotel.summary': 'Hệ thống đặt phòng khách sạn hoàn chỉnh gồm giao diện khách hàng, tra cứu & hủy đơn trực tuyến, API JSON và cổng quản trị phân quyền cho Admin và Lễ tân.',
      'work.hotel.f1': 'Danh mục 28 phòng mẫu, lọc theo hạng phòng, mức giá, tiện nghi và kiểm tra phòng trống',
      'work.hotel.f2': 'Đặt phòng trực tuyến kèm tạm tính chi phí, thuế, phí dịch vụ và xác nhận đơn',
      'work.hotel.f3': 'Trang quản trị phòng, hạng phòng, đơn đặt và thống kê tổng quan',
      'work.hotel.f4': 'Tích hợp CSRF token, PDO prepared statements, rate limiting và bảo vệ thư mục bằng .htaccess',
      'work.hotel.inquire': 'Tư vấn web tương tự',
      'work.meal.kind': 'Website bán hàng & trợ lý AI',
      'work.meal.summary': 'Cửa hàng thực phẩm tươi sạch và mâm cơm nấu nhanh tích hợp trợ lý Bếp Trưởng AI (Groq / Gemini), gợi ý món ăn theo nguyên liệu sẵn có trong tủ lạnh và trang quản trị đa mục.',
      'work.meal.f1': 'Danh mục 157 sản phẩm qua 8 nhóm, tìm kiếm nhanh, lọc giá, giỏ hàng, yêu thích và mã giảm giá',
      'work.meal.f2': 'Tính năng Tủ lạnh thông minh gợi ý set món phù hợp và tách phần nguyên liệu cần mua thêm',
      'work.meal.f3': 'Cẩm nang công thức cho phép thêm nhanh nguyên liệu vào giỏ hàng',
      'work.meal.f4': 'Khu vực quản trị sản phẩm, đơn hàng, khách hàng, bài viết, phản hồi và nhật ký AI',
      'work.meal.inquire': 'Tư vấn web tương tự',
      'work.poster.kind': 'Công cụ tự động hóa nội bộ',
      'work.poster.summary': 'Công cụ tự động hóa quy trình đăng tin cho thuê phòng và căn hộ lên Facebook Groups cùng Marketplace, vận hành trực tiếp qua Telegram Bot để tiết kiệm thời gian thao tác lặp lại mỗi ngày.',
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
      'work.poster.f1': 'Điều khiển hoàn toàn qua Telegram, hỗ trợ chọn nhóm và duyệt nội dung trước khi đăng',
      'work.poster.f2': 'Quét và quản lý danh sách nhóm đã tham gia theo từng khu vực',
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
      'services.s2.desc': 'Phù hợp mô hình khách sạn, căn hộ dịch vụ, phòng trọ mini, spa hoặc đơn vị cần bảng điều khiển theo dõi dữ liệu.',
      'services.s2.i1': 'Trang xem phòng/dịch vụ, lọc theo tiêu chí và giá',
      'services.s2.i2': 'Biểu mẫu đặt lịch, giữ phòng và tra cứu trạng thái đơn',
      'services.s2.i3': 'Phân quyền nhiều vai trò (quản trị viên, nhân viên)',
      'services.s2.i4': 'Dashboard thống kê và xuất dữ liệu phục vụ vận hành',
      'services.s3.title': 'Tool tự động hóa & tích hợp AI',
      'services.s3.desc': 'Giảm thao tác lặp đi lặp lại mỗi ngày bằng công cụ viết riêng cho quy trình làm việc của bạn.',
      'services.s3.i1': 'Bot Telegram điều khiển tác vụ và gửi thông báo tự động',
      'services.s3.i2': 'Công cụ đăng bài, xử lý ảnh và tổng hợp dữ liệu',
      'services.s3.i3': 'Tích hợp Gemini / Groq AI để viết nội dung hoặc hỗ trợ hỏi đáp',
      'services.s3.i4': 'Đóng gói file chạy thuận tiện trên máy tính Windows',
      'services.s4.title': 'Nâng cấp, sửa lỗi & tối ưu web có sẵn',
      'services.s4.desc': 'Hỗ trợ các website PHP/MySQL, JavaScript đang gặp lỗi, giao diện cũ hoặc cần mở rộng thêm chức năng.',
      'services.s4.i1': 'Sửa lỗi chức năng, lỗi cơ sở dữ liệu và lỗi hiển thị',
      'services.s4.i2': 'Chỉnh giao diện tương thích tốt trên điện thoại',
      'services.s4.i3': 'Tối ưu tốc độ tải trang và dung lượng hình ảnh',
      'services.s4.i4': 'Rà soát bảo mật cơ bản (SQL Injection, CSRF, phân quyền)',
      'support.title': 'Hỗ trợ & cam kết khi làm việc',
      'support.subtitle': 'Không dừng lại ở việc giao file code — phần quan trọng là giúp bạn vận hành ổn định và yên tâm sử dụng.',
      'support.c1.title': 'Tư vấn đúng nhu cầu thực tế',
      'support.c1.desc': 'Nghe kỹ mục tiêu kinh doanh trước khi đề xuất giải pháp, tránh tốn chi phí cho những tính năng không sử dụng.',
      'support.c2.title': 'Chuẩn điện thoại & máy tính',
      'support.c2.desc': 'Kiểm tra giao diện trên nhiều kích thước màn hình để khách truy cập xem rõ và thao tác mượt.',
      'support.c3.title': 'Hỗ trợ tên miền & hosting',
      'support.c3.desc': 'Hướng dẫn mua hoặc cấu hình tên miền, hosting và đưa website lên mạng hoạt động hoàn chỉnh.',
      'support.c4.title': 'Bàn giao đầy đủ mã nguồn',
      'support.c4.desc': 'Chuyển giao mã nguồn, cơ sở dữ liệu và tài khoản quản trị rõ ràng sau khi hoàn tất nghiệm thu.',
      'support.c5.title': 'Hướng dẫn & hỗ trợ sau bàn giao',
      'support.c5.desc': 'Hướng dẫn cách tự đăng bài, quản lý đơn và hỗ trợ xử lý lỗi kỹ thuật phát sinh theo thỏa thuận dự án.',
      'support.c6.title': 'Minh bạch phạm vi & bảo mật',
      'support.c6.desc': 'Thống nhất danh sách tính năng, tiến độ và chi phí trước khi bắt tay làm; bảo mật thông tin tài khoản và dữ liệu.',
      'packages.title': 'Gói triển khai tham khảo',
      'packages.subtitle': 'Chi phí phụ thuộc vào số trang, tính năng và mức độ tùy chỉnh. Gửi mô tả ngắn để nhận báo giá chi tiết và thời gian dự kiến.',
      'packages.quote': 'Báo giá theo yêu cầu',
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
      'packages.p2.f4': 'Bàn giao source, cơ sở dữ liệu và hướng dẫn vận hành',
      'packages.p3.name': 'Theo yêu cầu',
      'packages.p3.fit': 'Hợp viết tool tự động hóa, tích hợp AI hoặc hệ thống quản lý riêng.',
      'packages.p3.f1': 'Phân tích quy trình hiện tại và thiết kế luồng xử lý riêng',
      'packages.p3.f2': 'Bot Telegram, tự động hóa thao tác trình duyệt hoặc xử lý dữ liệu',
      'packages.p3.f3': 'Tích hợp API bên thứ ba (AI, gửi mail, thanh toán)',
      'packages.p3.f4': 'Cài đặt, hướng dẫn chạy thực tế và hỗ trợ tinh chỉnh',
      'process.title': 'Quy trình làm việc',
      'process.subtitle': 'Rõ ràng từng mốc để bạn luôn chủ động theo dõi tiến độ và kiểm tra trước khi thanh toán đủ.',
      'process.s1.title': 'Trao đổi yêu cầu',
      'process.s1.desc': 'Làm rõ mục tiêu, mẫu tham khảo, danh sách tính năng và thời gian mong muốn.',
      'process.s2.title': 'Chốt phạm vi & chi phí',
      'process.s2.desc': 'Gửi tóm tắt hạng mục, số vòng chỉnh sửa, tiến độ, báo giá và đặt cọc thống nhất.',
      'process.s3.title': 'Dựng bản demo',
      'process.s3.desc': 'Triển khai giao diện và tính năng cốt lõi để bạn xem trực tiếp và góp ý sớm.',
      'process.s4.title': 'Hoàn thiện & kiểm thử',
      'process.s4.desc': 'Chỉnh sửa theo phản hồi, kiểm tra kỹ trên điện thoại/máy tính và xử lý lỗi trước nghiệm thu.',
      'process.s5.title': 'Bàn giao & hỗ trợ',
      'process.s5.desc': 'Cài đặt lên host, bàn giao mã nguồn/tài liệu hướng dẫn và đồng hành sau khi đi vào chạy thật.',
      'faq.title': 'Câu hỏi thường gặp',
      'faq.subtitle': 'Những điều khách hàng thường hỏi trước khi bắt đầu làm website hoặc tool.',
      'faq.q1.q': 'Chưa có tên miền và hosting thì làm thế nào?',
      'faq.q1.a': 'Không vấn đề gì. Mình sẽ tư vấn gói tên miền và hosting phù hợp với nhu cầu (để bạn đứng tên sở hữu trực tiếp), rồi hỗ trợ cài đặt và trỏ web lên hoạt động hoàn chỉnh.',
      'faq.q2.q': 'Chi phí và hình thức thanh toán ra sao?',
      'faq.q2.a': 'Mỗi dự án được báo giá riêng dựa trên số lượng trang và tính năng thực tế. Quy trình chuẩn là cọc một phần theo thỏa thuận để bắt đầu, xem demo ổn định rồi mới thanh toán phần còn lại khi bàn giao.',
      'faq.q3.q': 'Thời gian hoàn thiện mất khoảng bao lâu?',
      'faq.q3.a': 'Tùy độ phức tạp: trang giới thiệu/landing page thường nhanh hơn web bán hàng, đặt phòng có trang quản trị hoặc tool tự động hóa. Thời hạn cụ thể luôn được chốt trước khi bắt đầu.',
      'faq.q4.q': 'Làm xong có phát sinh thêm tính năng mới được không?',
      'faq.q4.a': 'Được. Mã nguồn được viết rõ ràng để dễ mở rộng sau này. Nếu yêu cầu nằm ngoài danh sách đã chốt ban đầu, mình sẽ báo trước chi phí và thời gian làm thêm để bạn dễ quyết định.',
      'faq.q5.q': 'Tôi không rành kỹ thuật thì có tự quản lý được không?',
      'faq.q5.a': 'Với web có trang quản trị, bạn có thể tự thêm/sửa sản phẩm, phòng, giá và xem đơn hàng ngay trên giao diện tiếng Việt. Khi bàn giao mình luôn kèm hướng dẫn sử dụng chi tiết.',
      'faq.q6.q': 'Sau khi bàn giao có được hỗ trợ sửa lỗi không?',
      'faq.q6.a': 'Có. Thời gian bảo hành lỗi kỹ thuật và phạm vi hỗ trợ sau bàn giao được thống nhất rõ ngay khi chốt dự án, để bạn yên tâm khi đưa vào vận hành thực tế.',
      'contact.title': 'Bắt đầu trao đổi dự án',
      'contact.lead': 'Gửi ngắn gọn nhu cầu của bạn qua Zalo, Email hoặc điền biểu mẫu bên cạnh để tạo sẵn nội dung tin nhắn gửi nhanh.',
      'contact.zaloLabel': 'Zalo / Điện thoại',
      'contact.locationLabel': 'Địa điểm',
      'contact.locationVal': 'TP. Hồ Chí Minh, Việt Nam',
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
      'form.pkgBasic': 'Gói Cơ bản (báo giá theo yêu cầu)',
      'form.pkgStandard': 'Gói Tiêu chuẩn (báo giá theo yêu cầu)',
      'form.pkgCustom': 'Gói Theo yêu cầu (báo giá theo yêu cầu)',
      'form.noteLabel': 'Mô tả ngắn nhu cầu',
      'form.notePlaceholder': 'Mô tả ngành nghề, tính năng cần có hoặc đường dẫn tham khảo...',
      'form.sendZalo': 'Chép nội dung & mở Zalo',
      'form.sendEmail': 'Gửi qua Email',
      'form.copyOnly': 'Sao chép',
      'form.hint': 'Biểu mẫu tạo sẵn nội dung ngay trên trình duyệt của bạn, không lưu thông tin lên máy chủ trung gian.',
      'footer.top': 'Về đầu trang',
      'toast.copied': 'Đã sao chép nội dung tin nhắn.',
      'toast.zalo': 'Đã sao chép nội dung — dán vào cửa sổ Zalo vừa mở để gửi.',
      'toast.copyFail': 'Không thể tự sao chép, vui lòng gửi qua Email hoặc nhắn Zalo trực tiếp.',
    },
    en: {
      'meta.title': 'Jun Bùi — Web Development & Automation Services',
      'nav.skip': 'Skip to main content',
      'nav.work': 'Projects',
      'nav.services': 'Services',
      'nav.support': 'Support',
      'nav.process': 'Process',
      'nav.faq': 'FAQ',
      'nav.contact': 'Contact',
      'hero.title': 'Custom websites and automation tools built for real operations.',
      'hero.lead': 'I build e-commerce storefronts, booking platforms, internal dashboards, and AI-assisted automation tools tailored to how you actually work — clean, practical, and supported after handover.',
      'hero.ctaPrimary': 'Discuss your project',
      'hero.ctaSecondary': 'View projects',
      'hero.meta1Label': 'Engagement',
      'hero.meta1Val': 'Direct collaboration, custom quotes',
      'hero.meta2Label': 'Location',
      'hero.meta2Val': 'Ho Chi Minh City & remote',
      'hero.previewHotelDesc': 'Hotel booking, reservation lookup, and staff dashboard',
      'hero.previewMealDesc': 'Food storefront with smart fridge recommender and AI assistant',
      'hero.zoomHint': 'Click image to enlarge',
      'work.title': 'Selected projects',
      'work.subtitle': 'Recent web systems and automation tools built end to end. Click any screenshot to inspect it closely.',
      'work.viewSource': 'View source on GitHub',
      'work.hotel.kind': 'Booking & management website',
      'work.hotel.summary': 'A full hotel booking platform featuring customer-facing pages, online reservation lookup and cancellation, JSON API endpoints, and role-based Admin and Receptionist management.',
      'work.hotel.f1': '28 sample rooms across categories with price, amenity filtering, and availability checks',
      'work.hotel.f2': 'Online booking flow with live cost, tax, service-fee calculation, and confirmation',
      'work.hotel.f3': 'Admin console for managing rooms, categories, bookings, and overview metrics',
      'work.hotel.f4': 'CSRF protection, PDO prepared statements, rate limiting, and Apache .htaccess hardening',
      'work.hotel.inquire': 'Ask about a similar site',
      'work.meal.kind': 'E-commerce & AI assistant',
      'work.meal.summary': 'A fresh-food and quick-meal e-commerce platform combining an AI chef assistant (Groq / Gemini), ingredient-based meal suggestions, and a multi-module admin dashboard.',
      'work.meal.f1': '157 products across 8 categories with quick search, filtering, cart, wishlist, and vouchers',
      'work.meal.f2': 'Smart fridge tool recommending meal sets and listing missing ingredients to buy',
      'work.meal.f3': 'Recipe guides connected directly to one-click cart additions',
      'work.meal.f4': 'Admin views for products, orders, customers, articles, feedback, and AI logs',
      'work.meal.inquire': 'Ask about a similar site',
      'work.poster.kind': 'Internal automation tool',
      'work.poster.summary': 'An automation workflow that publishes rental listings to Facebook Groups and Marketplace through a Telegram Bot, cutting repetitive daily posting work.',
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
      'services.s2.i4': 'Overview dashboards and operational data views',
      'services.s3.title': 'Automation tools & AI integration',
      'services.s3.desc': 'Replace repetitive manual tasks with focused tools tailored to your daily workflow.',
      'services.s3.i1': 'Telegram bots for remote commands and automated alerts',
      'services.s3.i2': 'Publishing assistants, image processing, and data scripts',
      'services.s3.i3': 'Gemini / Groq API integration for drafting or Q&A',
      'services.s3.i4': 'Packaged Windows launchers for non-technical users',
      'services.s4.title': 'Upgrades, bug fixes & optimization',
      'services.s4.desc': 'Support for existing PHP/MySQL and JavaScript websites that need fixes, mobile polish, or new features.',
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
      'contact.lead': 'Reach out directly via Zalo or Email, or use the quick brief builder to draft a ready-to-send message.',
      'contact.zaloLabel': 'Zalo / Phone',
      'contact.locationLabel': 'Location',
      'contact.locationVal': 'Ho Chi Minh City, Vietnam',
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
      'form.pkgBasic': 'Essential tier (custom quote)',
      'form.pkgStandard': 'Standard tier (custom quote)',
      'form.pkgCustom': 'Custom tier (custom quote)',
      'form.noteLabel': 'Short project note',
      'form.notePlaceholder': 'Your business, needed features, or any reference links...',
      'form.sendZalo': 'Copy & open Zalo',
      'form.sendEmail': 'Send via Email',
      'form.copyOnly': 'Copy message',
      'form.hint': 'Your message is composed locally in the browser and is not stored on any server.',
      'footer.top': 'Back to top',
      'toast.copied': 'Message copied to clipboard.',
      'toast.zalo': 'Message copied — paste it into the Zalo chat to send.',
      'toast.copyFail': 'Could not copy automatically. Please use Email or message Zalo directly.',
    },
  };

  let currentLang = 'vi';
  let activePreviewKey = 'hotel';
  let lbProject = 'hotel';
  let lbIndex = 0;
  let lastTriggerEl = null;
  let toastTimer = null;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.vi[key] || key;
  }

  function applyLanguage(lang, persist = true) {
    currentLang = lang === 'en' ? 'en' : 'vi';
    document.documentElement.lang = currentLang;
    document.title = t('meta.title');

    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[currentLang][key]) el.textContent = I18N[currentLang][key];
    });

    $$('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (I18N[currentLang][key]) el.setAttribute('placeholder', I18N[currentLang][key]);
    });

    $$('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    updateStage(activePreviewKey);
    if (!$('#lightbox').hidden) renderLightbox();

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, currentLang);
      } catch {}
    }
  }

  function updateStage(key) {
    activePreviewKey = GALLERIES[key] ? key : 'hotel';
    const g = GALLERIES[activePreviewKey];
    const shot = g.images[0];
    $('#stage-img').src = shot.src;
    $('#stage-img').alt = `${g.title} — ${shot[currentLang]}`;
    $('#stage-title').textContent = g.title;
    $('#stage-desc').textContent = t(activePreviewKey === 'hotel' ? 'hero.previewHotelDesc' : 'hero.previewMealDesc');
    $$('.stage-tab').forEach((tab) => {
      const active = tab.dataset.preview === activePreviewKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }

  function openLightbox(projectKey, index, trigger) {
    if (!GALLERIES[projectKey]) return;
    lbProject = projectKey;
    lbIndex = Math.max(0, Math.min(index, GALLERIES[projectKey].images.length - 1));
    lastTriggerEl = trigger || document.activeElement;
    renderLightbox();
    $('#lightbox').hidden = false;
    document.body.style.overflow = 'hidden';
    $('#lightbox-close').focus();
  }

  function renderLightbox() {
    const g = GALLERIES[lbProject];
    const shot = g.images[lbIndex];
    $('#lightbox-img').src = shot.src;
    $('#lightbox-img').alt = `${g.title} — ${shot[currentLang]}`;
    $('#lightbox-caption').textContent = `${g.title} — ${shot[currentLang]}`;
    $('#lightbox-counter').textContent = `${lbIndex + 1} / ${g.images.length}`;
  }

  function closeLightbox() {
    $('#lightbox').hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') lastTriggerEl.focus();
  }

  function stepLightbox(delta) {
    const len = GALLERIES[lbProject].images.length;
    lbIndex = (lbIndex + delta + len) % len;
    renderLightbox();
  }

  function showToast(msg) {
    const toast = $('#toast');
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3400);
  }

  function buildBriefText() {
    const name = $('#f-name').value.trim();
    const serviceSel = $('#f-service');
    const pkgSel = $('#f-package');
    const note = $('#f-note').value.trim();
    const serviceLabel = serviceSel.options[serviceSel.selectedIndex].text;
    const pkgLabel = pkgSel.options[pkgSel.selectedIndex].text;

    if (currentLang === 'en') {
      const lines = [
        `Hi Jun Bùi, I would like to discuss a project.`,
        name ? `Name: ${name}` : null,
        `Service: ${serviceLabel}`,
        `Tier: ${pkgLabel}`,
        note ? `Details: ${note}` : null,
      ].filter(Boolean);
      return lines.join('\n');
    }

    const lines = [
      'Chào Jun Bùi, mình muốn trao đổi về nhu cầu làm dự án.',
      name ? `Tên: ${name}` : null,
      `Hạng mục: ${serviceLabel}`,
      `Gói tham khảo: ${pkgLabel}`,
      note ? `Mô tả: ${note}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch {}
      document.body.removeChild(ta);
      return ok;
    }
  }

  function scrollToContactWith(opts = {}) {
    if (opts.service) $('#f-service').value = opts.service;
    if (opts.pkg) $('#f-package').value = opts.pkg;
    $('#contact').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => $('#f-note').focus({ preventScroll: true }), 450);
  }

  // Event bindings
  $$('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  $$('.stage-tab').forEach((tab) => {
    tab.addEventListener('click', () => updateStage(tab.dataset.preview));
  });

  $('#stage-open').addEventListener('click', (e) => openLightbox(activePreviewKey, 0, e.currentTarget));

  $$('[data-switch-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.switchProject;
      const idx = Number(btn.dataset.switchIndex);
      const g = GALLERIES[key];
      const shot = g.images[idx];
      const img = $(`#${key}-active-img`);
      img.src = shot.src;
      img.alt = `${g.title} — ${shot[currentLang]}`;
      const mainBtn = $(`[data-lightbox-project="${key}"]`);
      mainBtn.dataset.lightboxIndex = String(idx);
      $$(`[data-switch-project="${key}"]`).forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  $$('[data-lightbox-project]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      openLightbox(btn.dataset.lightboxProject, Number(btn.dataset.lightboxIndex || 0), e.currentTarget);
    });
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

  $('#lightbox-close').addEventListener('click', closeLightbox);
  $('#lightbox-prev').addEventListener('click', () => stepLightbox(-1));
  $('#lightbox-next').addEventListener('click', () => stepLightbox(1));
  $('#lightbox').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!$('#lightbox').hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
      return;
    }
    if (e.key === 'Escape' && $('#site-nav').classList.contains('is-open')) {
      $('#site-nav').classList.remove('is-open');
      $('#menu-toggle').setAttribute('aria-expanded', 'false');
    }
  });

  // Mobile nav
  const menuBtn = $('#menu-toggle');
  const nav = $('#site-nav');
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  $$('#site-nav a').forEach((a) => {
    a.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Inquiry actions
  $('#btn-copy').addEventListener('click', async () => {
    const ok = await copyText(buildBriefText());
    showToast(ok ? t('toast.copied') : t('toast.copyFail'));
  });

  $('#btn-zalo').addEventListener('click', async () => {
    const ok = await copyText(buildBriefText());
    window.open(`https://zalo.me/${ZALO_PHONE}`, '_blank', 'noopener,noreferrer');
    showToast(ok ? t('toast.zalo') : t('toast.copyFail'));
  });

  $('#btn-email').addEventListener('click', () => {
    const subject = currentLang === 'en' ? 'Project inquiry — Jun Bùi' : 'Trao đổi nhu cầu dự án — Jun Bùi';
    const body = buildBriefText();
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  // Year & initial language
  $('#year').textContent = String(new Date().getFullYear());
  let savedLang = 'vi';
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === 'en' || v === 'vi') savedLang = v;
  } catch {}
  applyLanguage(savedLang, false);
})();
