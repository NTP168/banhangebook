/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronDown, 
  Download, 
  Check, 
  ArrowRight, 
  Star, 
  Smartphone, 
  CreditCard, 
  Building2, 
  Gift,
  Copy,
  Facebook,
  Link as LinkIcon,
  Layout,
  Zap,
  Clock,
  Plug
} from 'lucide-react';

// --- Types ---
type Step = 1 | 2 | 3;
type PaymentMethod = 'free' | 'vcb-transfer' | 'vcb-qr' | 'vcb-atm' | 'vcb-app';

interface FormData {
  name: string;
  phone: string;
  email: string;
  job: string;
  source: string;
}

// --- Components ---

export default function App() {
  const [step, setStep] = useState<Step>(1);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('free');
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    job: '',
    source: ''
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [copyToast, setCopyToast] = useState<string | null>(null);
  const qrCanvasRef = useRef<HTMLCanvasElement>(null);

  // --- Scroll Reveal Animation ---
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // --- QR Code Drawing ---
  useEffect(() => {
    if (paymentMethod === 'vcb-qr' && qrCanvasRef.current) {
      const canvas = qrCanvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const size = 160;
      const cell = 8;
      const n = size / cell;
      const data = '00020101021238590010A00000072701270006970436011012345678900208QRIBFTTA53037045802VN5920NGUYEN VAN A6005HANOI62220218EBOOK CLAUDECOWORK6304';
      const seed = data.split('').reduce((a, c) => a + c.charCodeAt(0), 0);

      const rand = (x: number, y: number) => {
        const v = Math.sin(seed * x * 31.7 + y * 17.3 + seed * 0.001) * 43758.5453;
        return v - Math.floor(v);
      };

      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, size, size);

      const drawCorner = (x: number, y: number) => {
        ctx.fillStyle = '#005f30';
        ctx.fillRect(x * cell, y * cell, 7 * cell, 7 * cell);
        ctx.fillStyle = '#fff';
        ctx.fillRect((x + 1) * cell, (y + 1) * cell, 5 * cell, 5 * cell);
        ctx.fillStyle = '#005f30';
        ctx.fillRect((x + 2) * cell, (y + 2) * cell, 3 * cell, 3 * cell);
      };

      drawCorner(0, 0);
      drawCorner(n - 7, 0);
      drawCorner(0, n - 7);

      ctx.fillStyle = '#005f30';
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          const inCorner = (i < 8 && j < 8) || (i >= n - 8 && j < 8) || (i < 8 && j >= n - 8);
          if (!inCorner && rand(i, j) > 0.5) {
            ctx.fillRect(i * cell, j * cell, cell - 1, cell - 1);
          }
        }
      }

      ctx.fillStyle = '#fff';
      ctx.fillRect(6 * cell, 6 * cell, 8 * cell, 8 * cell);
      ctx.fillStyle = '#005f30';
      ctx.font = 'bold 10px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('VCB', 10 * cell, 10.5 * cell);
    }
  }, [paymentMethod]);

  // --- Handlers ---
  const validate = () => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!formData.name.trim()) newErrors.name = 'Vui lòng nhập họ tên';
    if (!formData.phone.trim() || !/^(0|\+84)[0-9]{8,10}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Số điện thoại không hợp lệ';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email không hợp lệ';
    }
    if (!formData.job) newErrors.job = 'Vui lòng chọn nghề nghiệp';
    if (!formData.source) newErrors.source = 'Vui lòng chọn nguồn';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      setStep(2);
      window.scrollTo({ top: document.getElementById('payment')?.offsetTop, behavior: 'smooth' });
    }
  };

  const handleConfirm = () => {
    setStep(3);
    window.scrollTo({ top: document.getElementById('payment')?.offsetTop, behavior: 'smooth' });
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopyToast(`Đã sao chép ${label}: ${text}`);
    setTimeout(() => setCopyToast(null), 2000);
  };

  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-red-primary/20">
      {/* --- Hero Section --- */}
      <section className="relative min-h-screen flex flex-col justify-center items-center px-6 py-20 bg-ink overflow-hidden text-center">
        <div className="absolute top-[-100px] left-[-100px] w-[600px] h-[600px] rounded-full bg-radial-gradient from-red-primary/20 to-transparent pointer-events-none" />
        <div className="absolute bottom-[-80px] right-[-80px] w-[500px] h-[500px] rounded-full bg-radial-gradient from-blue-primary/20 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:52px_52px] pointer-events-none" />

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-mono text-[11px] tracking-[4px] text-red-primary uppercase mb-7"
        >
          <span className="opacity-40 mr-2">—</span> Ebook Miễn Phí <span className="opacity-40 ml-2">—</span>
        </motion.p>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="font-serif text-[clamp(44px,8vw,88px)] font-black text-white leading-[1.05] mb-2"
        >
          Claude <em className="text-red-primary not-italic block">Co-work</em>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-serif italic text-[clamp(16px,2.5vw,24px)] text-white/50 mb-12"
        >
          Từ chatbot thông thường đến nhân viên AI 24/7
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.5 }}
          className="w-[100px] h-[2px] bg-gradient-to-r from-transparent via-red-primary to-transparent mb-12"
        />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-12"
        >
          {[
            { n: '4', l: 'Siêu năng lực' },
            { n: '7', l: 'Skills thiết yếu' },
            { n: '8K+', l: 'App kết nối' },
            { n: '24/7', l: 'Tự động' }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <span className="block font-mono text-4xl text-gold-primary leading-none mb-1">{stat.n}</span>
              <span className="text-[11px] tracking-[2px] uppercase text-white/40">{stat.l}</span>
            </div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          className="mt-12 flex flex-col items-center gap-3"
        >
          <button 
            onClick={() => document.getElementById('payment')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2.5 bg-red-primary hover:bg-red-secondary text-white font-bold text-base px-10 py-4.5 rounded-full transition-all shadow-[0_8px_32px_rgba(200,80,42,0.35)] hover:translate-y-[-2px] hover:shadow-[0_12px_40px_rgba(200,80,42,0.45)]"
          >
            <Layout className="w-4.5 h-4.5" />
            Nhận Ebook Ngay — Miễn Phí
          </button>
          <p className="text-[12px] text-white/35 tracking-wider">✓ Không spam &nbsp;·&nbsp; ✓ Download ngay sau khi đăng ký &nbsp;·&nbsp; ✓ 100% miễn phí</p>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/25 text-[10px] tracking-[2px] uppercase animate-bounce">
          <span>Khám phá</span>
          <ChevronDown className="w-3.5 h-3.5" />
        </div>
      </section>

      {/* --- Pain Points Section --- */}
      <section className="bg-white border-t border-border-primary py-20 px-6">
        <div className="max-w-[900px] mx-auto reveal">
          <p className="font-mono text-[10px] tracking-[4px] uppercase text-red-primary mb-3.5">— Bạn có đang gặp những vấn đề này? —</p>
          <h2 className="font-serif text-[clamp(28px,4vw,46px)] font-bold leading-[1.15] mb-8">
            Tại sao bạn chỉ đang dùng <em className="text-red-primary not-italic">10%</em><br />tiềm năng của Claude?
          </h2>
          <div className="grid md:grid-cols-2 gap-3.5">
            {[
              { icon: '🔄', title: 'Phải giải thích lại mọi thứ mỗi lần', desc: 'Mỗi cuộc trò chuyện Claude lại quên hết — bạn phải bắt đầu từ zero, tốn thời gian vô ích.' },
              { icon: '📋', title: 'Không có quy trình tự động', desc: 'Bạn vẫn phải mở 5–10 app mỗi sáng, sao chép dán thủ công, không có gì chạy tự động.' },
              { icon: '🔌', title: 'AI tách biệt khỏi công việc thực', desc: 'Claude không thể đọc email của bạn, xem lịch, hay đăng Slack — nó sống trong hộp cát riêng.' },
              { icon: '⏰', title: 'Năng suất phụ thuộc vào sự có mặt', desc: 'AI chỉ làm việc khi bạn ngồi gõ. Bạn nghỉ = mọi thứ dừng lại. Đó không phải nhân viên thật.' }
            ].map((item, i) => (
              <div key={i} className="bg-light-primary rounded-xl p-6 flex gap-3.5 items-start">
                <span className="text-xl opacity-70 mt-0.5">{item.icon}</span>
                <div>
                  <strong className="block text-sm text-ink mb-1">{item.title}</strong>
                  <p className="text-sm text-muted-primary leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Benefits Section --- */}
      <section className="py-20 px-6">
        <div className="max-w-[900px] mx-auto reveal">
          <p className="font-mono text-[10px] tracking-[4px] uppercase text-red-primary mb-3.5">— Những gì bạn sẽ học được —</p>
          <h2 className="font-serif text-[clamp(28px,4vw,46px)] font-bold leading-[1.15] mb-8">
            4 Siêu năng lực biến Claude thành<br /><em className="text-red-primary not-italic">nhân viên AI thực sự</em>
          </h2>
          <div className="grid md:grid-cols-2 gap-4.5">
            {[
              { n: '1', icon: <Layout className="w-5 h-5" />, bg: 'rgba(200,80,42,0.1)', title: 'Tệp Claude.md', desc: 'Claude đọc danh tính của bạn trước mỗi cuộc trò chuyện. Không bao giờ phải giải thích lại — nó biết bạn là ai, bạn làm gì, bạn muốn gì.' },
              { n: '2', icon: <Zap className="w-5 h-5" />, bg: 'rgba(26,107,138,0.1)', title: 'Skills (Kỹ năng)', desc: 'Dạy Claude một quy trình một lần — nó nhớ mãi mãi. Gõ một từ khoá, kích hoạt toàn bộ workflow phức tạp trong vài giây.' },
              { n: '3', icon: <Plug className="w-5 h-5" />, bg: 'rgba(61,148,96,0.1)', title: 'Connectors (Kết nối)', desc: 'Kết nối Gmail, Slack, Notion, Google Calendar, GitHub và 38+ app khác. Claude hành động trực tiếp trong các app của bạn.' },
              { n: '4', icon: <Clock className="w-5 h-5" />, bg: 'rgba(201,154,46,0.1)', title: 'Scheduled Tasks', desc: 'Đặt lịch, Claude tự chạy. Bản tin sáng 7h, báo cáo cuối ngày 18h — tất cả tự động, kể cả khi bạn đang ngủ.' }
            ].map((item, i) => (
              <div key={i} className="bg-white border border-border-primary rounded-2xl p-7 relative overflow-hidden transition-all hover:shadow-[0_8px_32px_rgba(0,0,0,0.07)] hover:translate-y-[-3px]">
                <span className="absolute top-[-10px] right-4 font-serif text-[72px] font-black text-black/5 leading-none">{item.n}</span>
                <div className="w-11 h-11 rounded-lg flex items-center justify-center mb-3.5" style={{ backgroundColor: item.bg }}>
                  {item.icon}
                </div>
                <h4 className="font-serif text-lg font-bold mb-2">{item.title}</h4>
                <p className="text-[13.5px] text-muted-primary leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Preview Section --- */}
      <section className="bg-ink py-20 px-6">
        <div className="max-w-[900px] mx-auto reveal">
          <p className="font-mono text-[10px] tracking-[4px] uppercase text-red-primary mb-3.5">— Nội dung bên trong —</p>
          <h2 className="font-serif text-[clamp(28px,4vw,46px)] font-bold leading-[1.15] text-white mb-8">
            9 trang nội dung được chắt lọc<br />từ hàng trăm giờ thực hành
          </h2>
          <div className="flex flex-col border-t border-white/10 mt-8">
            {[
              { num: '00', title: 'Claude Co-work là gì?', desc: 'Tổng quan & so sánh người dùng thông thường vs mạnh mẽ', badge: 'Tổng quan' },
              { num: '01', title: 'Tệp Claude.md — Nhận dạng AI', desc: '6 thành phần bắt buộc để Claude luôn hiểu bạn', badge: 'Căn bản' },
              { num: '02', title: 'Skills — 7 Kỹ năng thiết yếu', desc: 'Morning Brief, Research, Meeting Notes, Slides, Visual, Diagram, Skill Creator', badge: 'Thực hành' },
              { num: '03', title: 'Connectors — Kết nối ứng dụng', desc: '38+ native + hack Zapier MCP cho 8.000+ app', badge: 'Nâng cao' },
              { num: '04', title: 'Scheduled Tasks — Tự động hoá', desc: 'Công thức nhân viên AI = Skills + Connectors + Lịch tự động', badge: 'Nâng cao' },
              { num: '05', title: 'Co-work vs. Claude Code', desc: 'Bảng so sánh đầy đủ & hướng dẫn chọn đúng công cụ', badge: 'So sánh' },
              { num: '06', title: 'Tổng kết & Checklist 7 bước', desc: 'Triển khai toàn bộ hệ thống ngay hôm nay', badge: 'Action' }
            ].map((ch, i) => (
              <div key={i} className="flex items-center gap-4.5 py-4.5 border-bottom border-white/10 group cursor-default">
                <span className="font-mono text-[11px] text-red-primary min-w-[28px] font-bold">{ch.num}</span>
                <div className="flex-1">
                  <strong className="block text-[15px] text-white mb-0.5 group-hover:text-red-primary transition-colors">{ch.title}</strong>
                  <span className="text-[12.5px] text-white/40">{ch.desc}</span>
                </div>
                <span className="font-mono text-[9px] bg-white/5 border border-white/10 rounded-full px-2.5 py-1 text-white/35">{ch.badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Testimonials Section --- */}
      <section className="py-20 px-6">
        <div className="max-w-[900px] mx-auto reveal">
          <p className="font-mono text-[10px] tracking-[4px] uppercase text-red-primary mb-3.5">— Phản hồi từ người đọc —</p>
          <h2 className="font-serif text-[clamp(28px,4vw,46px)] font-bold leading-[1.15] mb-8">
            Hàng nghìn người đã <em className="text-red-primary not-italic">thay đổi</em><br />cách làm việc với AI
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { name: 'Nguyễn Hải', role: 'Content Creator, HCM', text: '"Trước đây tôi mở 8 app mỗi sáng. Giờ chỉ cần đợi bản tin tự động lúc 7h và bắt đầu làm việc ngay."', color: 'bg-red-primary' },
              { name: 'Trần Linh', role: 'Project Manager, Hà Nội', text: '"Tôi đã tiết kiệm được hơn 3 tiếng mỗi ngày. Cái skill meeting notes một mình đã đáng để đọc cả ebook rồi."', color: 'bg-blue-primary' },
              { name: 'Phạm Duy', role: 'Startup Founder, Đà Nẵng', text: '"Zapier MCP là thứ tôi không biết mình cần đến khi đọc ebook này. Giờ Claude kết nối được tất cả tools tôi dùng."', color: 'bg-green-primary' }
            ].map((item, i) => (
              <div key={i} className="bg-white border border-border-primary rounded-xl p-5.5">
                <div className="text-gold-primary text-xs mb-2 tracking-widest">★★★★★</div>
                <p className="text-[13.5px] text-muted-primary leading-relaxed mb-3.5 italic">{item.text}</p>
                <div className="flex items-center gap-2.5">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center font-mono text-sm font-bold text-white shrink-0 ${item.color}`}>
                    {item.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <strong className="block text-sm font-semibold">{item.name}</strong>
                    <span className="text-[11px] text-muted-primary">{item.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Payment Section --- */}
      <section id="payment" className="bg-light-primary border-y border-border-primary py-20 px-6">
        <div className="max-w-[760px] mx-auto">
          <span className="inline-flex items-center gap-2 bg-ink text-white font-mono text-[11px] tracking-[2px] px-4 py-1.5 rounded-full mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-primary" /> Nhận ngay — Miễn phí 100%
          </span>

          <div className="bg-white border-[1.5px] border-border-primary rounded-[20px] overflow-hidden shadow-[0_8px_48px_rgba(0,0,0,0.06)]">
            {/* Header */}
            <div className="bg-ink p-8 md:p-9 flex flex-col md:flex-row md:items-center justify-between relative overflow-hidden">
              <div className="absolute inset-0 bg-radial-gradient from-red-primary/20 to-transparent pointer-events-none" />
              <div className="relative">
                <p className="font-mono text-[10px] tracking-[3px] text-red-primary mb-1.5 uppercase">CLAUDE CO-WORK EBOOK</p>
                <h3 className="font-serif text-[26px] text-white font-bold">Hướng Dẫn Toàn Diện</h3>
              </div>
              <div className="relative text-right mt-4 md:mt-0">
                <div className="text-sm text-white/30 line-through mb-0.5">Trị giá 199.000₫</div>
                <div className="font-mono text-4xl text-green-primary font-bold leading-none">MIỄN PHÍ</div>
                <small className="text-xs text-white/40 block mt-1">Điền thông tin để nhận ngay</small>
              </div>
            </div>

            {/* Steps Indicator */}
            <div className="px-8 md:px-9 pt-6">
              <div className="flex items-center gap-0 mb-7">
                {[
                  { n: 1, l: 'Thông tin' },
                  { n: 2, l: 'Xác nhận' },
                  { n: '✓', l: 'Download' }
                ].map((s, i) => (
                  <div key={i} className="flex items-center flex-1 last:flex-none">
                    <div className="flex items-center gap-2">
                      <div className={`w-7.5 h-7.5 rounded-full flex items-center justify-center text-xs font-bold transition-all shrink-0 
                        ${step === i + 1 ? 'bg-red-primary text-white' : (typeof s.n === 'string' || step > i + 1) ? 'bg-green-primary text-white' : 'bg-border-primary text-muted-primary'}`}>
                        {s.n}
                      </div>
                      <span className={`text-xs font-medium ${step === i + 1 ? 'text-red-primary' : (typeof s.n === 'string' || step > i + 1) ? 'text-green-primary' : 'text-muted-primary'}`}>
                        {s.l}
                      </span>
                    </div>
                    {i < 2 && (
                      <div className={`h-[2px] flex-1 mx-1 transition-all ${step > i + 1 ? 'bg-green-primary' : 'bg-border-primary'}`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="p-8 md:p-9 pt-0"
                >
                  <p className="text-sm font-semibold mb-5 text-ink">Nhập thông tin của bạn — <span className="text-red-primary">tất cả trường đều bắt buộc</span></p>

                  <div className="grid md:grid-cols-2 gap-3.5">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12px] font-semibold text-muted-primary tracking-wider uppercase">Họ và tên *</label>
                      <input 
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Nguyễn Văn A" 
                        className={`border-[1.5px] rounded-lg p-3 text-sm outline-none transition-all focus:border-red-primary ${errors.name ? 'border-red-500' : 'border-border-primary'}`}
                      />
                      {errors.name && <span className="text-[11px] text-red-500">{errors.name}</span>}
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12px] font-semibold text-muted-primary tracking-wider uppercase">Số điện thoại *</label>
                      <input 
                        type="tel" 
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="0912 345 678" 
                        className={`border-[1.5px] rounded-lg p-3 text-sm outline-none transition-all focus:border-red-primary ${errors.phone ? 'border-red-500' : 'border-border-primary'}`}
                      />
                      {errors.phone && <span className="text-[11px] text-red-500">{errors.phone}</span>}
                    </div>
                    <div className="flex flex-col gap-1.5 md:col-span-2">
                      <label className="text-[12px] font-semibold text-muted-primary tracking-wider uppercase">Email *</label>
                      <input 
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="email@example.com" 
                        className={`border-[1.5px] rounded-lg p-3 text-sm outline-none transition-all focus:border-red-primary ${errors.email ? 'border-red-500' : 'border-border-primary'}`}
                      />
                      {errors.email && <span className="text-[11px] text-red-500">{errors.email}</span>}
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12px] font-semibold text-muted-primary tracking-wider uppercase">Nghề nghiệp *</label>
                      <select 
                        value={formData.job}
                        onChange={(e) => setFormData({ ...formData, job: e.target.value })}
                        className={`border-[1.5px] rounded-lg p-3 text-sm outline-none transition-all focus:border-red-primary bg-white ${errors.job ? 'border-red-500' : 'border-border-primary'}`}
                      >
                        <option value="">-- Chọn nghề nghiệp --</option>
                        <option>Content Creator / Blogger</option>
                        <option>Marketer / Copywriter</option>
                        <option>Doanh nhân / Startup</option>
                        <option>Lập trình viên / Developer</option>
                        <option>Giáo viên / Đào tạo</option>
                        <option>Nhà thiết kế</option>
                        <option>Freelancer</option>
                        <option>Khác</option>
                      </select>
                      {errors.job && <span className="text-[11px] text-red-500">{errors.job}</span>}
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12px] font-semibold text-muted-primary tracking-wider uppercase">Bạn biết đến ebook qua đâu? *</label>
                      <select 
                        value={formData.source}
                        onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                        className={`border-[1.5px] rounded-lg p-3 text-sm outline-none transition-all focus:border-red-primary bg-white ${errors.source ? 'border-red-500' : 'border-border-primary'}`}
                      >
                        <option value="">-- Chọn nguồn --</option>
                        <option>Facebook / Instagram</option>
                        <option>YouTube</option>
                        <option>Bạn bè giới thiệu</option>
                        <option>Google tìm kiếm</option>
                        <option>TikTok</option>
                        <option>Khác</option>
                      </select>
                      {errors.source && <span className="text-[11px] text-red-500">{errors.source}</span>}
                    </div>
                  </div>

                  <div className="mt-7">
                    <p className="text-[13px] font-semibold text-muted-primary tracking-wider uppercase mb-3.5">Phương thức thanh toán (ebook miễn phí — chọn "Nhận miễn phí")</p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {[
                        { id: 'free', icon: <Gift className="w-4 h-4" />, label: 'Nhận miễn phí' },
                        { id: 'vcb-transfer', icon: <Building2 className="w-4 h-4" />, label: 'Chuyển khoản VCB' },
                        { id: 'vcb-qr', icon: <Smartphone className="w-4 h-4" />, label: 'QR Code VCB' },
                        { id: 'vcb-atm', icon: <CreditCard className="w-4 h-4" />, label: 'Thẻ ATM VCB' },
                        { id: 'vcb-app', icon: <Smartphone className="w-4 h-4" />, label: 'VCB Digibank' }
                      ].map((m) => (
                        <button 
                          key={m.id}
                          onClick={() => setPaymentMethod(m.id as PaymentMethod)}
                          className={`flex items-center gap-2 px-4.5 py-2.5 border-[1.5px] rounded-full text-sm font-medium transition-all
                            ${paymentMethod === m.id ? 'border-vcb-primary bg-vcb-primary/5 text-vcb-primary' : 'border-border-primary bg-white hover:border-red-primary'}`}
                        >
                          {m.icon}
                          {m.label}
                        </button>
                      ))}
                    </div>

                    <div className="min-h-[100px]">
                      {paymentMethod === 'free' && (
                        <div className="bg-green-primary/5 border border-green-primary/20 rounded-xl p-4 text-sm text-green-primary">
                          <strong>🎉 Ebook này hoàn toàn MIỄN PHÍ!</strong><br />
                          <span className="text-muted-primary">Điền đầy đủ thông tin ở trên và click "Nhận Ebook Ngay" để download ngay lập tức.</span>
                        </div>
                      )}

                      {paymentMethod === 'vcb-transfer' && (
                        <div className="bg-gradient-to-br from-[#004d28] to-[#006b38] rounded-xl p-7 text-white relative overflow-hidden">
                          <div className="absolute top-[-40px] right-[-40px] w-50 h-50 rounded-full bg-white/5" />
                          <div className="flex items-center gap-2.5 mb-5">
                            <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center">
                              <Building2 className="w-5.5 h-5.5 text-vcb-primary" />
                            </div>
                            <span className="font-mono text-[13px] font-bold tracking-wider">VIETCOMBANK</span>
                          </div>
                          <div className="grid md:grid-cols-2 gap-3.5">
                            {[
                              { label: 'Số tài khoản', value: '1234567890' },
                              { label: 'Chủ tài khoản', value: 'NGUYEN VAN A' },
                              { label: 'Ngân hàng', value: 'Vietcombank — CN HCM' },
                              { label: 'Nội dung chuyển khoản', value: `EBOOK ${formData.name.toUpperCase().replace(/\s+/g, '').substring(0, 10) || 'CLAUDECOWORK'}` }
                            ].map((f, i) => (
                              <div key={i} onClick={() => copyToClipboard(f.value, f.label)} className="bg-white/10 rounded-lg p-3 cursor-pointer hover:bg-white/15 transition-all">
                                <div className="text-[10px] opacity-60 uppercase tracking-wider mb-1">{f.label}</div>
                                <div className="font-mono text-sm font-bold tracking-tight">{f.value}</div>
                                <div className="text-[10px] opacity-50 mt-1">👆 Click để sao chép</div>
                              </div>
                            ))}
                            <div className="md:col-span-2 bg-white/15 border border-white/20 rounded-lg p-3.5 text-center">
                              <div className="text-[11px] opacity-70 mb-1 tracking-wider">Số tiền (Ebook miễn phí — nhập 0đ)</div>
                              <div className="font-mono text-[22px] font-bold text-[#7eff9e]">0 ₫ — MIỄN PHÍ</div>
                            </div>
                          </div>
                        </div>
                      )}

                      {paymentMethod === 'vcb-qr' && (
                        <div className="bg-gradient-to-br from-[#004d28] to-[#006b38] rounded-xl p-7 text-white text-center">
                          <div className="flex items-center justify-center gap-2.5 mb-5">
                            <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center">
                              <Smartphone className="w-5.5 h-5.5 text-vcb-primary" />
                            </div>
                            <span className="font-mono text-[13px] font-bold tracking-wider">VIETCOMBANK — Quét QR</span>
                          </div>
                          <div className="inline-block bg-white rounded-xl p-4 mb-2.5">
                            <canvas ref={qrCanvasRef} width="160" height="160" className="block" />
                          </div>
                          <p className="text-xs opacity-60">Quét bằng app VCB Digibank hoặc bất kỳ app ngân hàng nào hỗ trợ VietQR</p>
                        </div>
                      )}

                      {(paymentMethod === 'vcb-atm' || paymentMethod === 'vcb-app') && (
                        <div className="bg-gradient-to-br from-[#004d28] to-[#006b38] rounded-xl p-7 text-white">
                          <div className="flex items-center gap-2.5 mb-5">
                            <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center">
                              {paymentMethod === 'vcb-atm' ? <CreditCard className="w-5.5 h-5.5 text-vcb-primary" /> : <Smartphone className="w-5.5 h-5.5 text-vcb-primary" />}
                            </div>
                            <span className="font-mono text-[13px] font-bold tracking-wider">VIETCOMBANK — {paymentMethod === 'vcb-atm' ? 'Thẻ ATM' : 'VCB Digibank'}</span>
                          </div>
                          <div className="text-white/85 text-sm leading-relaxed space-y-2">
                            <p className="mb-3"><strong className="text-[#7eff9e]">Hướng dẫn thực hiện:</strong></p>
                            {paymentMethod === 'vcb-atm' ? (
                              <>
                                <p>1. Đến máy ATM Vietcombank gần nhất</p>
                                <p>2. Chèn thẻ → Nhập PIN</p>
                                <p>3. Chọn "Chuyển khoản" → "Trong hệ thống VCB"</p>
                                <p>4. Nhập STK: <strong className="font-mono text-[#ffd54f]">1234567890</strong></p>
                                <p>5. Nhập số tiền (0 hoặc tự nguyện)</p>
                                <p>6. Nội dung: <strong className="font-mono text-[#ffd54f]">EBOOK CLAUDECOWORK</strong></p>
                              </>
                            ) : (
                              <>
                                <p>1. Mở app <strong>VCB Digibank</strong> trên điện thoại</p>
                                <p>2. Chọn <strong>Chuyển tiền</strong> → <strong>Trong nước</strong></p>
                                <p>3. Nhập STK: <strong className="font-mono text-[#ffd54f]">1234567890</strong></p>
                                <p>4. Nhập số tiền: <strong>0đ</strong></p>
                                <p>5. Nội dung: <strong className="font-mono text-[#ffd54f]">EBOOK CLAUDECOWORK</strong></p>
                              </>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <button 
                    onClick={handleNext}
                    className="w-full mt-5 p-4.5 bg-red-primary hover:bg-red-secondary text-white rounded-xl font-bold text-base transition-all flex items-center justify-center gap-2.5 shadow-[0_6px_24px_rgba(200,80,42,0.3)]"
                  >
                    <ArrowRight className="w-4.5 h-4.5" />
                    Nhận Ebook Ngay
                  </button>
                  <p className="text-center text-[12px] text-muted-primary mt-2.5">🔒 Thông tin được bảo mật tuyệt đối · Không spam email</p>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="p-8 md:p-9 pt-0"
                >
                  <div className="text-center pb-6 border-b border-border-primary mb-6">
                    <div className="w-16 h-16 rounded-full bg-green-primary/10 border-2 border-green-primary flex items-center justify-center mx-auto mb-3.5 text-2xl text-green-primary">
                      <Check className="w-7 h-7" />
                    </div>
                    <h4 className="font-serif text-[22px] font-bold mb-1.5">Thông tin đã được xác nhận!</h4>
                    <p className="text-[13.5px] text-muted-primary">Kiểm tra lại thông tin bên dưới trước khi nhận ebook</p>
                  </div>

                  <div className="bg-light-primary rounded-xl p-4.5 mb-5 space-y-2">
                    {[
                      { l: 'Họ tên', v: formData.name },
                      { l: 'Điện thoại', v: formData.phone },
                      { l: 'Email', v: formData.email },
                      { l: 'Nghề nghiệp', v: formData.job },
                      { l: 'Ebook', v: 'Claude Co-work — Hướng Dẫn Toàn Diện' },
                      { l: 'Phí', v: 'MIỄN PHÍ 🎉', color: 'text-green-primary' }
                    ].map((row, i) => (
                      <div key={i} className="flex justify-between py-1.5 border-b border-border-primary last:border-none last:font-bold last:text-sm text-[13.5px]">
                        <span className="text-muted-primary">{row.l}</span>
                        <span className={row.color}>{row.v}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <button 
                      onClick={() => setStep(1)}
                      className="flex-1 p-3.5 border-[1.5px] border-border-primary rounded-xl bg-white font-bold text-sm text-muted-primary hover:bg-light-primary transition-all"
                    >
                      ← Sửa lại
                    </button>
                    <button 
                      onClick={handleConfirm}
                      className="flex-[2] p-3.5 bg-red-primary hover:bg-red-secondary text-white rounded-xl font-bold text-base transition-all flex items-center justify-center gap-2.5 shadow-[0_6px_24px_rgba(200,80,42,0.3)]"
                    >
                      <Download className="w-4.5 h-4.5" />
                      Xác nhận & Download ngay
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-10 md:p-12 text-center"
                >
                  <div className="text-[56px] mb-4 animate-pulse">📗</div>
                  <h4 className="font-serif text-2xl font-bold mb-2 text-green-primary">Ebook đã sẵn sàng!</h4>
                  <p className="text-sm text-muted-primary mb-6 max-w-[360px] mx-auto">
                    Cảm ơn <strong>{formData.name.split(' ').pop()}</strong>! File PDF của bạn đã sẵn sàng để tải về. Chúc bạn học tốt!
                  </p>
                  <a 
                    href="#" 
                    className="inline-flex items-center gap-2.5 bg-green-primary hover:bg-[#2d7848] text-white font-bold text-[15px] px-9 py-4 rounded-full transition-all shadow-[0_6px_24px_rgba(61,148,96,0.3)] hover:translate-y-[-2px] hover:shadow-[0_10px_32px_rgba(61,148,96,0.4)]"
                  >
                    <Download className="w-4.5 h-4.5" />
                    Tải Ebook PDF — Miễn Phí
                  </a>
                  <p className="mt-4 text-[12px] text-muted-primary">
                    📁 File PDF · ~2MB · Không cần cài thêm phần mềm<br />
                    💌 Link download cũng đã được gửi đến email của bạn
                  </p>

                  <div className="mt-6 pt-5 border-t border-border-primary">
                    <p className="text-[13px] text-muted-primary mb-3">Chia sẻ với bạn bè nếu thấy hữu ích 👇</p>
                    <div className="flex justify-center gap-2.5 flex-wrap">
                      <button className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1877f2] text-white rounded-md text-[13px] font-semibold">
                        <Facebook className="w-4 h-4" /> Facebook
                      </button>
                      <button 
                        onClick={() => copyToClipboard(window.location.href, 'Link')}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-ink text-white rounded-md text-[13px] font-semibold"
                      >
                        <LinkIcon className="w-4 h-4" /> Sao chép link
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* --- FAQ Section --- */}
      <section className="py-20 px-6">
        <div className="max-w-[900px] mx-auto reveal">
          <p className="font-mono text-[10px] tracking-[4px] uppercase text-red-primary mb-3.5">— Câu hỏi thường gặp —</p>
          <h2 className="font-serif text-[clamp(28px,4vw,46px)] font-bold leading-[1.15] mb-8">
            Giải đáp <em className="text-red-primary not-italic">mọi thắc mắc</em>
          </h2>
          <div className="flex flex-col border-t border-border-primary">
            {[
              { q: 'Ebook này thực sự miễn phí không? Có điều kiện gì không?', a: 'Hoàn toàn miễn phí, không có điều kiện gì. Bạn chỉ cần điền thông tin để chúng tôi biết ai đang nhận ebook và gửi thêm tài liệu hữu ích trong tương lai. Không spam, không bán thông tin.' },
              { q: 'Tôi cần cài thêm phần mềm gì để đọc ebook không?', a: 'Không. Ebook ở định dạng PDF — bạn có thể đọc trực tiếp trên điện thoại (iOS/Android), máy tính (Mac/Windows), hoặc máy tính bảng. Không cần cài thêm bất kỳ phần mềm nào.' },
              { q: 'Claude Co-work có miễn phí không? Tôi có cần trả tiền để dùng không?', a: 'Claude Desktop App (bao gồm Co-work) miễn phí tải xuống. Tuy nhiên để dùng đầy đủ tính năng, bạn cần tài khoản Claude Pro (~20 USD/tháng) hoặc dùng API. Ebook sẽ giúp bạn tối ưu hoá giá trị từ mỗi đồng bạn bỏ ra.' },
              { q: 'Tôi không có kiến thức kỹ thuật, có đọc được không?', a: 'Ebook được viết cho người dùng phổ thông, không yêu cầu kiến thức kỹ thuật. Mọi thứ được giải thích từ đầu với ví dụ thực tế. Nếu bạn biết dùng Facebook, bạn có thể làm theo ebook này.' },
              { q: 'Phần thanh toán Vietcombank để làm gì nếu ebook miễn phí?', a: 'Đây là tính năng tùy chọn để bạn ủng hộ tác giả nếu thấy ebook hữu ích. Bạn hoàn toàn không cần thanh toán để nhận ebook. Chỉ cần chọn "Nhận miễn phí" và điền thông tin là xong.' }
            ].map((faq, i) => (
              <details key={i} className="group border-b border-border-primary">
                <summary className="flex justify-between items-center py-4.5 cursor-pointer font-semibold text-[15px] list-none">
                  {faq.q}
                  <ChevronDown className="w-4.5 h-4.5 text-muted-primary transition-transform group-open:rotate-180" />
                </summary>
                <div className="pb-4 text-sm text-muted-primary leading-relaxed">
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-ink text-white/40 text-center py-10 px-6 text-[13px]">
        <p>© 2025 <strong className="text-red-primary">Claude Co-work Ebook</strong> · Tất cả quyền được bảo lưu</p>
        <p className="mt-1.5">Không liên kết chính thức với Anthropic · Thông tin chỉ mang tính giáo dục</p>
      </footer>

      {/* --- Toast --- */}
      <AnimatePresence>
        {copyToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-6 left-1/2 bg-ink text-white text-[13px] px-5.5 py-2.5 rounded-full z-[9999] pointer-events-none shadow-xl"
          >
            {copyToast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
