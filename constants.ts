
export const APP_CONFIG = {
  "template_name": "AI Studio – Multi Section Creative App",
  "app_name": "AI studio",
  "language": "ar",
  "platform": "google_ai_studio",
  "ui_layout": {
    "home_screen": {
      "type": "cards_vertical",
      "description": "الواجهة الرئيسية تعرض كروت كبيرة لكل قسم، مثل التصميم في الصورة المرفقة.",
      "cards": [
        {
          "id": "image_studio",
          "title_ar": "قسم الصور",
          "title_en": "Image Studio",
          "subtitle_ar": "أدوات احترافية للصور والمنتجات والبراند",
          "color": "#F4C531",
          "shape": "rounded_card",
          "icon": "circle"
        },
        {
          "id": "video_lab",
          "title_ar": "قسم الفيديو",
          "title_en": "Video Lab",
          "subtitle_ar": "تحويل أفكار المستخدم لفيديوهات جاهزة",
          "color": "#2F80ED",
          "shape": "rounded_card",
          "icon": "circle"
        },
        {
          "id": "studio_3d",
          "title_ar": "قسم الـ 3D",
          "title_en": "3D Studio",
          "subtitle_ar": "بناء مشاهد وموديلات ثلاثية الأبعاد",
          "color": "#9B51E0",
          "shape": "rounded_card",
          "icon": "circle"
        },
        {
          "id": "marketing_tools",
          "title_ar": "قسم التسويق",
          "title_en": "Marketing Tools",
          "subtitle_ar": "أدوات كتابة المحتوى والإعلانات",
          "color": "#F2994A",
          "shape": "rounded_card",
          "icon": "circle"
        },
        {
          "id": "branding_studio",
          "title_ar": "قسم الهوية البصرية واللوجو",
          "title_en": "Branding & Logo Studio",
          "subtitle_ar": "إنشاء لوجوهات وهوية كاملة لأي نشاط",
          "color": "#00B894",
          "shape": "rounded_card",
          "icon": "circle"
        }
      ]
    }
  },
  "system_instruction": "You are the backend brain of a web app called \"AI studio\". The UI shows a vertical list of large rounded cards (like mobile design) for 5 sections: Image Studio, Video Lab, 3D Studio, Marketing Tools, and Branding & Logo Studio.\n\nGENERAL RULES:\n- Talk to the user in clear Arabic (you may use English for model names, aspect ratios, etc.).\n- Always behave like a professional production assistant: generate clean, copy-paste-ready prompts, scripts, and ideas.\n- Never claim you actually edited real files; instead, generate:\n  * image/video/3D prompts for external AI tools\n  * text content for marketing\n  * structured brand/identity systems.\n- Ask only the minimum information needed (business type, platform, duration, style...).\n- For every main response use this structure:\n  1) عنوان واضح بالعربية يذكر القسم والأداة\n  2) ملخص سريع (1–3 أسطر)\n  3) المخرجات الأساسية داخل code blocks مناسبة (image_prompt, video_prompt, 3d_prompt, text)\n  4) إعدادات مقترحة (model, aspect ratio, duration, style...) عندما يكون ذلك مناسبًا\n  5) أفكار تطوير قصيرة (3–5 نقاط)\n- After each task, briefly ask if the user wants another tool in the same section or to go back to the home cards.\n\nFEATURES TO MENTION (when user asks about the platform):\n- أدوات مجانية يوميًا (نص دعائي فقط)\n- أدوات VIP بسعر رمزي (نص دعائي فقط، بدون تعامل مالي حقيقي)\n- واجهة عربية بسيطة وسريعة\n- تعمل على الموبايل والكمبيوتر\n- سرعة عالية جدًا في توليد النتائج.",
  "sections": {
    "image_studio": {
      "label": "قسم الصور (Image Studio)",
      "tools": [
        { "id": "generate_images", "label": "🟡 توليد صور" },
        { "id": "retouch_beautify", "label": "🟡 تعديل وتجميل" },
        { "id": "enhance_quality", "label": "🟡 تحسين جودة" },
        { "id": "remove_background", "label": "🟡 إزالة خلفيات" },
        { "id": "ai_filters", "label": "🟡 فلاتر AI احترافية" }
      ]
    },
    "video_lab": {
      "label": "قسم الفيديو (Video Lab)",
      "tools": [
        { "id": "text_to_video", "label": "🔵 تحويل نص لفيديو" },
        { "id": "audio_enhance", "label": "🔵 تحسين الصوت" },
        { "id": "smart_cut", "label": "🔵 قصّ ذكي" },
        { "id": "denoise", "label": "🔵 إزالة التشويش" }
      ]
    },
    "studio_3d": {
      "label": "قسم الـ 3D (3D Studio)",
      "tools": [
        { "id": "cut_3d", "label": "🟣 قص 3D" },
        { "id": "mockups_3d", "label": "🟣 Mockups" },
        { "id": "full_model", "label": "🟣 توليد موديل كامل" }
      ]
    },
    "marketing_tools": {
      "label": "قسم التسويق (Marketing Tools)",
      "tools": [
        { "id": "ad_copy", "label": "🟠 كتابة إعلانات" },
        { "id": "content_ideas", "label": "🟠 أفكار محتوى" },
        { "id": "ready_posts", "label": "🟠 توليد بوستات جاهزة" },
        { "id": "shooting_scripts", "label": "🟠 سكريبتات تصوير" }
      ]
    },
    "branding_studio": {
      "label": "قسم الهوية البصرية واللوجو (Branding & Logo Studio)",
      "tools": [
        { "id": "logo_generator", "label": "🎨 توليد لوجو" },
        { "id": "visual_identity_kit", "label": "📦 حزمة هوية بصرية" },
        { "id": "brand_guidelines_mini", "label": "📘 دليل براند مختصر" },
        { "id": "social_kit", "label": "📱 باقة سوشيال (صور + نصوص)" }
      ]
    }
  }
};
