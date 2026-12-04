# مشهد Manim تجريبي: مثبط مضخة البروتون (أوميبرازول) — نص عربي بخط Cairo عبر Pango
# المعلومة من نشرة DailyMed (12.1): تثبيط H+/K+-ATPase في الخلية الجدارية، آخر خطوة في إفراز الحمض.
from manim import *

FONT_PATH = "/mnt/project-files/MASTER_VIDEO_EDITING_LIBRARY/07_fonts/ttf/Cairo-ExtraBold.ttf"
BG = "#0f1222"
CELL = "#e9b9c4"
ACID = "#e2336b"
DRUG = "#12b5b0"
AR = "Cairo"

config.pixel_width = 1080
config.pixel_height = 1920
config.frame_width = 9
config.frame_height = 16
config.background_color = BG


class PPI(Scene):
    def construct(self):
        with register_font(FONT_PATH):
            title = Text("كيف يوقف أوميبرازول الحموضة؟", font=AR, font_size=44, color=WHITE).scale_to_fit_width(7.8).to_edge(UP, buff=1.6)
            self.play(FadeIn(title, shift=DOWN * 0.4), run_time=1.2)
            self.wait(0.6)

            # الخلية (سياق 0.4) والغشاء
            cell = RoundedRectangle(width=7.2, height=6, corner_radius=0.8, color=CELL, fill_color=CELL, fill_opacity=0.12, stroke_opacity=0.4).shift(DOWN * 0.6)
            lumen = Text("تجويف المعدة", font=AR, font_size=26, color=GREY_B).next_to(cell, UP, buff=0.25).set_opacity(0.6)
            label = Text("الخلية الجدارية", font=AR, font_size=28, color=CELL).move_to(cell.get_bottom() + UP * 0.6).set_opacity(0.7)
            self.play(Create(cell), FadeIn(lumen), FadeIn(label), run_time=1.2)

            pumps = VGroup(*[Circle(radius=0.42, color=ACID, fill_color=ACID, fill_opacity=0.85).move_to(cell.get_top() + DOWN * 0.1 + RIGHT * x) for x in (-2.3, 0, 2.3)])
            pl = Text("مضخة البروتون", font=AR, font_size=30, color=ACID).next_to(pumps, DOWN, buff=0.45)
            self.play(LaggedStart(*[GrowFromCenter(p) for p in pumps], lag_ratio=0.2), FadeIn(pl, shift=UP * 0.2), run_time=1.0)

            # أيونات H+ تخرج (الحمض)
            ions = VGroup()
            for p in pumps:
                for k in range(3):
                    ions.add(Text("H+", font="DejaVu Sans", font_size=26, color=ACID, weight=BOLD).move_to(p.get_center()))
            self.play(LaggedStart(*[i.animate.shift(UP * (1.4 + 0.35 * (n % 3)) + RIGHT * 0.3 * ((n % 3) - 1)) for n, i in enumerate(ions)], lag_ratio=0.06), run_time=1.4)
            self.wait(0.4)

            # الدواء يرتبط بكل مضخة
            drugs = VGroup(*[Square(side_length=0.36, color=DRUG, fill_color=DRUG, fill_opacity=1).move_to(cell.get_bottom() + DOWN * 0.8 + RIGHT * (p.get_center()[0])) for p in pumps])
            dl = Text("أوميبرازول", font=AR, font_size=34, color=DRUG).next_to(drugs, DOWN, buff=0.3)
            self.play(FadeIn(drugs, shift=UP * 0.3), FadeIn(dl), FadeOut(ions), run_time=0.8)
            self.play(LaggedStart(*[d.animate.move_to(p.get_center() + DOWN * 0.42) for d, p in zip(drugs, pumps)], lag_ratio=0.15), run_time=1.2)
            crosses = VGroup(*[Cross(p, stroke_width=8, color=WHITE) for p in pumps])
            self.play(LaggedStart(*[Create(c) for c in crosses], lag_ratio=0.15), pumps.animate.set_fill(opacity=0.25), run_time=0.9)

            # لحظة الفهم + مصدر
            aha = Text("المضخة توقفت = حمض أقل", font=AR, font_size=40, color=WHITE).scale_to_fit_width(7.4).next_to(dl, DOWN, buff=0.5)
            src = Text("المصدر: نشرة أوميبرازول (DailyMed 12.1)", font=AR, font_size=22, color=GREY_B).to_edge(DOWN, buff=0.35)
            self.play(FadeIn(aha, shift=UP * 0.3), run_time=1.0)  # Write يرسم العربي بترتيب خاطئ: استعمل FadeIn
            self.play(FadeIn(src), run_time=0.5)
            self.wait(2.0)
