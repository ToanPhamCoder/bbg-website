/**
 * Primary navigation used by Navbar / Footer.
 */
export const mainNavigation = [
  { label: 'Trang chủ', path: '/', end: true },
  { label: 'Giới thiệu', path: '/about' },
  { label: 'Dịch vụ', path: '/services' },
  { label: 'Dự án', path: '/portfolio' },
  { label: 'Liên hệ', path: '/contact' },
];

export const footerNavigation = [
  {
    title: 'Công ty',
    links: [
      { label: 'Giới thiệu', path: '/about' },
      { label: 'Dịch vụ', path: '/services' },
      { label: 'Dự án', path: '/portfolio' },
      { label: 'Liên hệ', path: '/contact' },
    ],
  },
  {
    title: 'Dịch vụ',
    links: [
      { label: 'Facebook Ads', path: '/services' },
      { label: 'TikTok Ads', path: '/services' },
      { label: 'Branding', path: '/services' },
      { label: 'Affiliate', path: '/services' },
    ],
  },
  {
    title: 'Hỗ trợ',
    links: [
      { label: 'Chính sách bảo mật', path: '/privacy' },
      { label: 'Điều khoản', path: '/terms' },
      { label: 'FAQ', path: '/contact' },
    ],
  },
];

export default mainNavigation;
