import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCheck } from 'lucide-react';

const CHAT_SCRIPT = [
  {
    id: 'msg-1',
    sender: 'student',
    text: 'Namaste! Planning for July & Oct 2027 Japan intake — when do JLPT N5 & NAT 5Q classes start?',
    time: '10:14 AM',
  },
  {
    id: 'msg-2',
    sender: 'counselor',
    text: 'Namaste! New Putalisadak-28 batches open weekly with full COE & visa guidance.',
    time: '10:15 AM',
  },
  {
    id: 'msg-3',
    sender: 'student',
    text: 'How can I book a free 1-on-1 counseling session?',
    time: '10:16 AM',
  },
  {
    id: 'msg-4',
    sender: 'counselor',
    text: 'Call 9744462547 or email info@globalstudynetwork.edu.np — parents welcome!',
    time: '10:16 AM',
  },
];

// Timeline steps (cumulative message count + optional typing indicator before next reply)
const LOOP_SEQUENCE = [
  { count: 1, typing: false, delayMs: 1400 },
  { count: 1, typing: true, delayMs: 1100 },
  { count: 2, typing: false, delayMs: 2200 },
  { count: 3, typing: false, delayMs: 1500 },
  { count: 3, typing: true, delayMs: 1100 },
  { count: 4, typing: false, delayMs: 3600 },
];

function TypingDots() {
  return (
    <motion.div
      key="typing-indicator"
      initial={{ opacity: 0, y: 6, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -4, scale: 0.96 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      aria-label="Counselor is typing"
      className="mr-auto inline-flex items-center gap-1 rounded-2xl rounded-bl-sm border border-zinc-200/80 bg-[#F7F7F4]/95 px-3 py-2 shadow-xs"
    >
      {[0, 1, 2].map((dot) => (
        <motion.span
          key={dot}
          className="h-1.5 w-1.5 rounded-full bg-[#007A42]/75"
          animate={{ y: [0, -3.5, 0], opacity: [0.45, 1, 0.45] }}
          transition={{
            duration: 0.75,
            repeat: Infinity,
            delay: dot * 0.14,
            ease: 'easeInOut',
          }}
        />
      ))}
    </motion.div>
  );
}

/**
 * WhyLiveCounselingChat
 * Looping `motion/react` student-counselor chat embedded inside the left
 * Bento iPhone frame. Pauses cleanly offscreen, on hidden tabs, and switches
 * to a crisp static snapshot under `prefers-reduced-motion: reduce`.
 */
export default function WhyLiveCounselingChat() {
  const containerRef = useRef(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined'
      ? true
      : document.visibilityState === 'visible'
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const onVis = () => setIsTabVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.08 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !isInView || !isTabVisible) return undefined;
    const current = LOOP_SEQUENCE[stepIdx];
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => (prev + 1) % LOOP_SEQUENCE.length);
    }, current.delayMs);
    return () => window.clearTimeout(timer);
  }, [stepIdx, prefersReducedMotion, isInView, isTabVisible]);

  // Under reduced motion, show a calm, readable 3-message static snapshot
  const activeStep = prefersReducedMotion
    ? { count: 4, typing: false }
    : LOOP_SEQUENCE[stepIdx];

  // Show the latest 3 messages when message 4 arrives so everything stays crisp inside the phone frame
  const allVisible = CHAT_SCRIPT.slice(0, activeStep.count);
  const displayedMessages =
    allVisible.length > 3 ? allVisible.slice(allVisible.length - 3) : allVisible;

  return (
    <div ref={containerRef} className="mt-2.5 flex flex-col gap-2">
      <AnimatePresence initial={false} mode="popLayout">
        {displayedMessages.map((msg) => {
          const isStudent = msg.sender === 'student';
          return (
            <motion.div
              key={msg.id}
              layout={!prefersReducedMotion}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 10, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: -8, scale: 0.96 }
              }
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className={
                isStudent
                  ? 'ml-auto max-w-[86%]'
                  : 'mr-auto max-w-[88%]'
              }
            >
              <div
                className={
                  isStudent
                    ? 'rounded-2xl rounded-br-sm bg-[#007A42] px-3 py-2 text-[10px] leading-[1.42] font-medium text-white shadow-xs'
                    : 'rounded-2xl rounded-bl-sm border border-zinc-200/80 bg-gradient-to-b from-[#F7F8F5] to-[#EFF2EC]/90 px-3 py-2 text-[10px] leading-[1.42] text-brand-ink/85 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]'
                }
              >
                {msg.text}
              </div>
              <div
                className={`mt-0.5 flex items-center gap-1 text-[8.5px] text-brand-ink/45 ${
                  isStudent ? 'justify-end' : 'justify-start'
                }`}
              >
                <CheckCheck
                  className={`h-2.5 w-2.5 ${
                    isStudent ? 'text-[#007A42]' : 'text-[#273791]/75'
                  }`}
                  aria-hidden="true"
                />
                <span>{msg.time}</span>
              </div>
            </motion.div>
          );
        })}

        {!prefersReducedMotion && activeStep.typing && <TypingDots />}
      </AnimatePresence>
    </div>
  );
}
