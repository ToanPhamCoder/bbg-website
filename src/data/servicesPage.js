export const servicesPage = {
  hero: {
    eyebrow: 'Dịch vụ',
    title: 'Giải pháp Digital Marketing toàn diện',
    description:
      'Từ ads performance đến branding và event, BBG thiết kế hệ thống tăng trưởng phù hợp từng giai đoạn doanh nghiệp.',
    primaryCta: { label: 'Nhận báo giá', to: '/contact' },
    secondaryCta: { label: 'Xem dự án', to: '/portfolio' },
  },
  overview: [
    {
      id: 'facebook-ads',
      title: 'Facebook Ads',
      summary:
        'Chiến dịch Meta Ads tối ưu chuyển đổi và mở rộng tệp khách hàng.',
      icon: 'Megaphone',
      href: '/services#facebook-ads',
    },
    {
      id: 'tiktok-ads',
      title: 'TikTok Ads',
      summary: 'Khai thác short-form content và funnel bán hàng trên TikTok.',
      icon: 'Video',
      href: '/services#tiktok-ads',
    },
    {
      id: 'affiliate',
      title: 'Affiliate Marketing',
      summary: 'Xây dựng hệ thống affiliate giúp mở rộng doanh số quy mô lớn.',
      icon: 'Share2',
      href: '/services#affiliate',
    },
    {
      id: 'branding',
      title: 'Branding',
      summary:
        'Định vị thương hiệu và hệ nhận diện nhất quán trên mọi điểm chạm.',
      icon: 'Sparkles',
      href: '/services#branding',
    },
    {
      id: 'event',
      title: 'Event Organization',
      summary:
        'Tổ chức sự kiện thương hiệu tạo trải nghiệm và lan tỏa mạnh mẽ.',
      icon: 'CalendarDays',
      href: '/services#event',
    },
  ],
  details: [
    {
      id: 'facebook-ads',
      title: 'Facebook Ads',
      overview:
        'Thiết kế và tối ưu chiến dịch Meta Ads theo funnel rõ ràng: awareness, consideration và conversion.',
      benefits: [
        'Tối ưu CPA / ROAS theo mục tiêu kinh doanh',
        'Xây dựng audience chất lượng và lookalike',
        'Creative testing có hệ thống',
        'Báo cáo minh bạch theo tuần',
      ],
      workflow: [
        'Audit tài khoản & mục tiêu',
        'Thiết kế chiến lược campaign',
        'Sản xuất creative & tracking',
        'Chạy test, tối ưu và scale',
      ],
      pricing: {
        starter: 'Từ 8.000.000đ / tháng',
        note: 'Ngân sách media riêng. Báo giá chi tiết theo mục tiêu.',
      },
      faqs: [
        {
          id: 'fb-1',
          question: 'BBG có quản lý cả Creative không?',
          answer:
            'Có. Chúng tôi hỗ trợ ý tưởng, sản xuất và testing creative theo chu kỳ tối ưu.',
        },
        {
          id: 'fb-2',
          question: 'Thời gian thấy kết quả là bao lâu?',
          answer: 'Thường sau 2–4 tuần test ổn định, tùy ngành và ngân sách.',
        },
      ],
    },
    {
      id: 'tiktok-ads',
      title: 'TikTok Ads',
      overview:
        'Khai thác tốc độ lan tỏa của TikTok để tăng nhận diện và thúc đẩy chuyển đổi với nội dung bản địa.',
      benefits: [
        'Nội dung short-form đúng insight',
        'Kết hợp Spark Ads và In-feed',
        'Tối ưu theo conversion event',
        'Scale nhanh khi tìm thấy winner',
      ],
      workflow: [
        'Nghiên cứu trend & insight',
        'Lên kịch bản nội dung',
        'Setup campaign & pixel',
        'Iterate creative hàng tuần',
      ],
      pricing: {
        starter: 'Từ 10.000.000đ / tháng',
        note: 'Phù hợp thương hiệu cần tăng trưởng awareness + sales.',
      },
      faqs: [
        {
          id: 'tt-1',
          question: 'Có cần sẵn kho content không?',
          answer:
            'Không bắt buộc. BBG có thể hỗ trợ sản xuất hoặc brief KOL/KOC.',
        },
        {
          id: 'tt-2',
          question: 'TikTok Ads có phù hợp B2B không?',
          answer:
            'Có với một số ngành. Chúng tôi sẽ tư vấn dựa trên hành vi khách hàng mục tiêu.',
        },
      ],
    },
    {
      id: 'affiliate',
      title: 'Affiliate Marketing',
      overview:
        'Thiết kế và vận hành hệ thống affiliate giúp thương hiệu mở rộng doanh số thông qua mạng lưới đối tác.',
      benefits: [
        'Xây dựng cơ chế hoa hồng rõ ràng',
        'Tuyển chọn và quản lý publisher',
        'Tracking đơn hàng minh bạch',
        'Tối ưu chi phí theo hiệu quả',
      ],
      workflow: [
        'Thiết kế model & offer',
        'Setup tracking hệ thống',
        'Onboard publisher',
        'Tối ưu conversion & payout',
      ],
      pricing: {
        starter: 'Setup từ 15.000.000đ',
        note: 'Phí vận hành theo quy mô mạng lưới.',
      },
      faqs: [
        {
          id: 'af-1',
          question: 'Có hỗ trợ nền tảng tracking không?',
          answer:
            'Có. Chúng tôi tư vấn và triển khai theo hạ tầng hiện có của bạn.',
        },
        {
          id: 'af-2',
          question: 'Ngành nào phù hợp affiliate?',
          answer:
            'Thương mại điện tử, làm đẹp, giáo dục, tài chính tiêu dùng và nhiều ngành có đơn hàng online.',
        },
      ],
    },
    {
      id: 'branding',
      title: 'Branding',
      overview:
        'Xây dựng định vị, thông điệp và hệ nhận diện giúp thương hiệu khác biệt và nhất quán.',
      benefits: [
        'Định vị rõ ràng trên thị trường',
        'Bộ nhận diện trực quan chuyên nghiệp',
        'Storytelling đồng bộ đa kênh',
        'Tăng brand recall dài hạn',
      ],
      workflow: [
        'Research & workshop',
        'Định vị & messaging',
        'Thiết kế hệ nhận diện',
        'Guideline & rollout',
      ],
      pricing: {
        starter: 'Từ 25.000.000đ / dự án',
        note: 'Tùy phạm vi brand book và tài sản sáng tạo.',
      },
      faqs: [
        {
          id: 'br-1',
          question: 'BBG có làm rebrand không?',
          answer:
            'Có. Chúng tôi hỗ trợ từ audit thương hiệu đến hệ nhận diện mới.',
        },
        {
          id: 'br-2',
          question: 'Thời gian hoàn thành bao lâu?',
          answer: 'Thông thường 4–8 tuần tùy độ phức tạp.',
        },
      ],
    },
    {
      id: 'event',
      title: 'Event Organization',
      overview:
        'Tổ chức sự kiện thương hiệu từ concept đến vận hành, tạo trải nghiệm đáng nhớ và lan tỏa truyền thông.',
      benefits: [
        'Concept sáng tạo và đúng brand',
        'Vận hành chuyên nghiệp on-site',
        'Kết nối truyền thông & content',
        'Đo lường hiệu quả sự kiện',
      ],
      workflow: [
        'Brief & ý tưởng sự kiện',
        'Lập kế hoạch & ngân sách',
        'Triển khai sản xuất',
        'Vận hành và báo cáo',
      ],
      pricing: {
        starter: 'Báo giá theo quy mô sự kiện',
        note: 'Phù hợp launch, workshop, activation và gala.',
      },
      faqs: [
        {
          id: 'ev-1',
          question: 'BBG nhận sự kiện offline và hybrid?',
          answer: 'Có. Chúng tôi hỗ trợ cả offline, livestream và hybrid.',
        },
        {
          id: 'ev-2',
          question: 'Có hỗ trợ media coverage không?',
          answer: 'Có thể tích hợp content, PR và social amplification.',
        },
      ],
    },
  ],
  cta: {
    title: 'Cần đề xuất dịch vụ phù hợp với doanh nghiệp?',
    description:
      'Đội ngũ BBG sẽ tư vấn giải pháp và lộ trình triển khai cụ thể.',
    button: { label: 'Nhận tư vấn miễn phí', to: '/contact' },
  },
};
