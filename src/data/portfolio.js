export const portfolioPage = {
  hero: {
    eyebrow: 'Portfolio',
    title: 'Dự án và case study tiêu biểu',
    description:
      'Những câu chuyện tăng trưởng được xây dựng từ chiến lược rõ ràng, thực thi sắc bén và tối ưu liên tục.',
    primaryCta: { label: 'Bắt đầu dự án', to: '/contact' },
  },
  categories: [
    'Tất cả',
    'Facebook Ads',
    'TikTok Ads',
    'Branding',
    'Build Shop',
    'Affiliate',
  ],
  projects: [
    {
      id: 'beauty-brand',
      title: 'Beauty Brand Scale-up',
      category: 'Facebook Ads',
      summary: 'Tăng trưởng đơn hàng online 210% trong 90 ngày.',
      image:
        'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80',
      problem:
        'Thương hiệu làm đẹp có traffic nhưng tỷ lệ chuyển đổi thấp và CPA cao.',
      solution:
        'Tái cấu trúc funnel Meta Ads, tối ưu creative theo từng stage và cải thiện landing.',
      execution: [
        'Audit toàn bộ account và audience',
        'Xây dựng hệ creative test hàng tuần',
        'Tối ưu checkout và tracking conversion',
      ],
      result:
        'ROAS tăng 2.1x, CPA giảm 37%, doanh thu ổn định tháng sau tháng.',
      gallery: [
        {
          id: 'b1',
          src: 'https://images.unsplash.com/photo-1596462502278-27bfdd403348?auto=format&fit=crop&w=900&q=80',
          alt: 'Campaign beauty visual',
        },
        {
          id: 'b2',
          src: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
          alt: 'Product shoot',
        },
        {
          id: 'b3',
          src: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80',
          alt: 'Social creative',
        },
      ],
    },
    {
      id: 'fmcg-tiktok',
      title: 'FMCG Viral Launch',
      category: 'TikTok Ads',
      summary: 'Ra mắt sản phẩm mới với 12M+ impressions tuần đầu.',
      image:
        'https://images.unsplash.com/photo-1611162617474-5b21e11e251f?auto=format&fit=crop&w=1000&q=80',
      problem: 'Sản phẩm mới cần tạo awareness nhanh trên tệp Gen Z.',
      solution:
        'Kết hợp UGC, Spark Ads và seeding KOC để tạo vòng lan tỏa tự nhiên.',
      execution: [
        'Nghiên cứu hook và trend format',
        'Sản xuất chuỗi nội dung ngắn',
        'Scale winner ads trong 72 giờ',
      ],
      result: '12M+ impressions, engagement rate cao vượt benchmark ngành.',
      gallery: [
        {
          id: 't1',
          src: 'https://images.unsplash.com/photo-1611162616305-c69b3037c7bb?auto=format&fit=crop&w=900&q=80',
          alt: 'TikTok content',
        },
        {
          id: 't2',
          src: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',
          alt: 'Retail activation',
        },
        {
          id: 't3',
          src: 'https://images.unsplash.com/photo-1556745753-b2904692e3fc?auto=format&fit=crop&w=900&q=80',
          alt: 'Campaign team',
        },
      ],
    },
    {
      id: 'ecommerce-rebuild',
      title: 'E-commerce Rebuild',
      category: 'Build Shop',
      summary: 'Tối ưu trải nghiệm mua hàng, tăng conversion rate 38%.',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
      problem: 'Website cũ chậm, UX rối và tỷ lệ bỏ giỏ hàng cao.',
      solution:
        'Thiết kế lại hành trình mua hàng, tối ưu tốc độ và trust signals.',
      execution: [
        'Audit UX/UI và analytics',
        'Rebuild storefront và checkout',
        'A/B test CTA và product page',
      ],
      result: 'Conversion rate tăng 38%, bounce rate giảm rõ rệt.',
      gallery: [
        {
          id: 'e1',
          src: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=900&q=80',
          alt: 'Store dashboard',
        },
        {
          id: 'e2',
          src: 'https://images.unsplash.com/photo-1556742111-a301076d9d18?auto=format&fit=crop&w=900&q=80',
          alt: 'Checkout experience',
        },
        {
          id: 'e3',
          src: 'https://images.unsplash.com/photo-1556741533-6e784ef7ea0e?auto=format&fit=crop&w=900&q=80',
          alt: 'Product listing',
        },
      ],
    },
    {
      id: 'fintech-branding',
      title: 'Fintech Rebrand',
      category: 'Branding',
      summary: 'Hệ nhận diện mới giúp tăng brand recall trên thị trường.',
      image:
        'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=80',
      problem: 'Thương hiệu fintech thiếu bản sắc và khó tạo niềm tin.',
      solution: 'Xây dựng lại định vị, tone of voice và hệ nhận diện hiện đại.',
      execution: [
        'Brand workshop với leadership',
        'Thiết kế logo và visual system',
        'Ra mắt bộ brand guideline',
      ],
      result: 'Tăng độ nhận diện và thống nhất truyền thông đa kênh.',
      gallery: [
        {
          id: 'f1',
          src: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
          alt: 'Brand moodboard',
        },
        {
          id: 'f2',
          src: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=80',
          alt: 'Visual identity',
        },
        {
          id: 'f3',
          src: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?auto=format&fit=crop&w=900&q=80',
          alt: 'Brand applications',
        },
      ],
    },
    {
      id: 'affiliate-network',
      title: 'Affiliate Network Launch',
      category: 'Affiliate',
      summary: 'Xây dựng mạng lưới publisher và tăng doanh số ổn định.',
      image:
        'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1000&q=80',
      problem: 'Doanh nghiệp muốn mở rộng sales nhưng chi phí ads tăng cao.',
      solution:
        'Thiết kế affiliate model, offer hấp dẫn và hệ thống tracking rõ ràng.',
      execution: [
        'Thiết kế cơ chế hoa hồng',
        'Onboard publisher chiến lược',
        'Tối ưu landing theo nguồn traffic',
      ],
      result: 'Đóng góp 28% doanh số online sau 3 tháng vận hành.',
      gallery: [
        {
          id: 'a1',
          src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
          alt: 'Partner workshop',
        },
        {
          id: 'a2',
          src: 'https://images.unsplash.com/photo-1542744173-8e2bd1f53cec?auto=format&fit=crop&w=900&q=80',
          alt: 'Performance review',
        },
        {
          id: 'a3',
          src: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=900&q=80',
          alt: 'Growth dashboard',
        },
      ],
    },
    {
      id: 'retail-activation',
      title: 'Retail Activation Series',
      category: 'Facebook Ads',
      summary: 'Chiến dịch omnichannel thúc đẩy traffic cửa hàng.',
      image:
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80',
      problem: 'Cửa hàng vật lý thiếu traffic chất lượng vào mùa cao điểm.',
      solution:
        'Chạy local awareness + offer campaigns kết hợp content cửa hàng.',
      execution: [
        'Geo targeting theo cụm cửa hàng',
        'Creative theo từng ưu đãi vùng',
        'Đồng bộ CRM và check-in offline',
      ],
      result: 'Lượt ghé cửa hàng tăng 46% trong chiến dịch 6 tuần.',
      gallery: [
        {
          id: 'r1',
          src: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=900&q=80',
          alt: 'Store front',
        },
        {
          id: 'r2',
          src: 'https://images.unsplash.com/photo-1555529902-5261145633bf?auto=format&fit=crop&w=900&q=80',
          alt: 'In-store experience',
        },
        {
          id: 'r3',
          src: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=900&q=80',
          alt: 'Customer journey',
        },
      ],
    },
  ],
};
