"""Build blog cover images from official-site screenshots in public/img/shots/.

Run:  python scripts/make-covers.py
Writes public/img/covers/<slug>.jpg (1200x750). To add a post, save a screenshot
of each tool's official site as public/img/shots/<tool>.jpg and list it in COVERS.
"""
import os
from pathlib import Path

import cv2
import numpy as np

os.chdir(Path(__file__).resolve().parent.parent)
S = 'public/img/shots/'
# ---- covers (1200x750, screenshots only) ----
W,H=1200,750
def fit(slug,w,h,anchor='c'):
    im=cv2.imread(S+slug+'.jpg'); ih,iw=im.shape[:2]
    s=max(w/iw,h/ih)
    im=cv2.resize(im,(max(w,round(iw*s)),max(h,round(ih*s))),interpolation=cv2.INTER_LANCZOS4)
    x=0 if anchor=='l' else (im.shape[1]-w)//2
    return im[:h,x:x+w].copy()
def single(slug):
    im=cv2.imread(S+slug+'.jpg'); ih,iw=im.shape[:2]
    bar=56; bh=H-bar
    c=np.full((H,W,3),255,np.uint8); c[:bar]=(246,243,241)
    for i,col in enumerate([(87,95,255),(46,188,254),(64,200,40)]): cv2.circle(c,(34+i*30,28),9,col,-1,cv2.LINE_AA)
    s=W/iw; r=cv2.resize(im,(W,round(ih*s)),interpolation=cv2.INTER_LANCZOS4)
    if r.shape[0]>=bh: c[bar:]=r[:bh]
    else:  # short crop: fill the rest with the page's own bottom colour
        c[bar:bar+r.shape[0]]=r; c[bar+r.shape[0]:]=np.median(r[-3:],axis=(0,1)).astype(np.uint8)
    return c
def contain(slug, w, h):
    """Whole page width, never cut sideways; short pages are padded with their own bottom colour."""
    im = cv2.imread(S + slug + '.jpg')
    r = cv2.resize(im, (w, round(im.shape[0] * w / im.shape[1])), interpolation=cv2.INTER_AREA if w < im.shape[1] else cv2.INTER_LANCZOS4)
    out = np.empty((h, w, 3), np.uint8)
    out[:] = np.median(r[-3:], axis=(0, 1)).astype(np.uint8)
    n = min(h, r.shape[0])
    out[:n] = r[:n]
    return out


def grid(slugs):
    c = np.full((H, W, 3), (42, 23, 15), np.uint8)
    g = 12
    w2 = (W - 3 * g) // 2
    h2 = (H - 3 * g) // 2
    mid = (W - w2) // 2
    boxes = {
        2: [(mid - 150, g, w2 + 300, h2), (mid - 150, 2 * g + h2, w2 + 300, h2)],
        3: [(g, g, w2, h2), (2 * g + w2, g, w2, h2), (mid, 2 * g + h2, w2, h2)],
        4: [(g + i % 2 * (w2 + g), g + i // 2 * (h2 + g), w2, h2) for i in range(4)],
    }[len(slugs)]
    for s, (x, y, w, h) in zip(slugs, boxes):
        c[y:y + h, x:x + w] = contain(s, w, h)
    return c


tripo,rodin,meshy='tripo','rodin','meshy-docs-troubleshooting'
COVERS={
'how-to-remove-background-noise-from-your-mic':['krisp'],
'how-to-schedule-tiktok-posts':['vista-social','buffer'],
'how-to-make-presentation-slides-with-ai':['genspark','popai'],
'how-to-summarize-a-pdf-with-ai':['popai','jenni'],
'how-to-make-a-3d-game-asset-with-ai':['tripo','meshy'],
'how-to-texture-a-3d-model-with-ai':['meshy','tripo'],
'how-to-make-a-landing-page-with-ai':['base44','emergent'],
'how-to-track-competitor-prices-with-a-scraping-api':['scrape-do-home','scrape-do-pricing'],
'ai-3d-printed-miniatures-figurines':['meshy','tripo'],
'best-ai-dictation-apps-mac-windows':['wispr-flow','superwhisper','aqua-voice'],
    'best-web-hosting-for-small-business':['bluehost','hostinger','siteground','dreamhost'],
'how-to-write-an-essay-with-ai-ethically':['jenni','paperpal','grammarly'],
'how-to-make-a-low-content-book-for-kdp':['bookbolt','canva'],
'how-to-run-a-live-quiz-in-a-presentation':['ahaslides','mentimeter'],
'how-to-back-up-phone-photos-and-free-up-storage':['terabox','easeus-data-recovery'],
'how-to-build-an-app-with-base44':['base44','lovable'],
'text-to-3d-model-prompts-guide':['tripo','meshy','rodin'],
'how-to-transcribe-audio-to-text':['notta','krisp','otter','wispr-flow'],
'how-to-clean-an-email-list':['zerobounce','bounceban','millionverifier'],
'ai-product-photos-guide':['getimg','canva'],
'best-ai-tools-for-students':['jenni','notta','wispr-flow','ahaslides'],
'ai-tool-refund-policies-study':['invideo','ahaslides','easeus-data-recovery','superwhisper'],
'ai-tools-for-small-business':['hubspot','notion','elevenlabs','canva'],
'automations-to-save-hours':['make','zapier','hubspot','notion'],
'best-email-verification-tools':['bounceban','millionverifier','allegrow','zerobounce'],
'black-friday-ai-saas-deals-2026':['invideo','submagic','fliki','opusclip'],
'chatcut-alternatives':['chatcut'],
'chatgpt-prompt-framework-for-marketers':['jasper','claude','gemini'],
'context-dev-first-look':['context-dev'],
'email-deliverability-checklist':['brevo','mailerlite','activecampaign'],
'emergent-vs-lovable':['emergent','lovable'],
'fix-ai-3d-models-for-printing':[tripo,rodin,meshy,'blender-3d-print-toolbox'],
'how-to-choose-email-marketing-software':['brevo','kit','mailerlite','klaviyo'],
'kommodo-first-look':['kommodo'],'medo-first-look':['medo'],'pacdora-first-look':['pacdora'],'pexo-first-look':['pexo'],
'sell-ai-3d-prints-license':[tripo,rodin,meshy],
'photo-to-stl-3d-print':[tripo,'meshy',rodin],
'free-ai-3d-model-generator-plans':[tripo,'meshy',rodin],
'test-ai-tool-before-you-pay':['base44','ahaslides','fliki','kommodo'],
'toolsaday-first-look':['toolsaday'],'verdent-first-look':['verdent'],'vidu-first-look':['vidu'],
'tripo-pricing-guide':['tripo'],
'meshy-3d-printing-workflow':['meshy'],
'rodin-hyper3d-pricing-guide':['rodin'],
'invideo-credits-explained':['invideo'],
'videogen-pricing-guide':['videogen'],
'fliki-faceless-video-guide':['fliki'],
'submagic-captions-pricing-guide':['submagic'],
'opusclip-podcast-clips-guide':['opusclip'],
'pixverse-pricing-guide':['pixverse'],
'joggai-avatar-ads-guide':['joggai'],
'how-to-turn-a-product-page-into-a-video-ad':['creatify-url-to-video'],
'crayo-faceless-shorts-guide':['crayo'],
'focusee-screen-recording-guide':['focusee'],
'wispr-flow-dictation-guide':['wispr-flow'],
'krisp-remote-calls-guide':['krisp'],
'notta-transcription-pricing-guide':['notta'],
'jenni-ai-pricing-students-guide':['jenni'],
'getimg-ai-pricing-guide':['getimg'],
'base44-pricing-app-cost-guide':['base44'],
'vista-social-agency-pricing-guide':['vista-social'],
'ahaslides-live-polls-pricing-guide':['ahaslides'],
'bounceban-catch-all-verification-guide':['bounceban'],
'scrape-do-pricing-credit-guide':['scrape-do'],
'domestika-plus-pricing-guide':['domestika'],
'easeus-recover-deleted-files-guide':['easeus-data-recovery'],
'genspark-pricing-credits-guide':['genspark'],
'xmind-pricing-pro-vs-premium':['xmind'],
'flowith-pricing-guide':['flowith'],
'appy-pie-pricing-app-builder-guide':['appy-pie'],
'packify-ai-packaging-design-pricing':['packify'],
'xtiles-pricing-visual-planner-guide':['xtiles'],
'mindmanager-pricing-plans-guide':['mindmanager'],
'terabox-free-vs-premium':['terabox'],
'book-bolt-pricing-kdp-guide':['bookbolt'],
'popai-pricing-credits-guide':['popai'],
'pixazo-pricing-guide':['pixazo'],
'tapnow-pricing-tapies-guide':['tapnow'],
'genspark-vs-flowith-vs-popai':['genspark','flowith','popai'],
'pacdora-vs-packify':['pacdora','packify'],
'focusee-vs-kommodo':['focusee','kommodo'],
'best-ai-app-builders-non-coders':['base44','emergent','medo','appy-pie'],
'xmind-vs-mindmanager-vs-xtiles':['xmind','mindmanager','xtiles'],
'how-to-make-a-mind-map':['xmind','mindmanager','xtiles'],'pixverse-vs-vidu':['pixverse','vidu'],
'recover-deleted-photos-from-sd-card':['easeus-data-recovery','disk-drill'],'turn-blog-post-into-video':['fliki','invideo','videogen'],
'how-to-make-a-photo-slideshow-video-with-ai':['invideo','fliki','pixverse'],'how-to-turn-a-long-video-into-shorts-with-ai':['opusclip','submagic'],
'schedule-instagram-posts-vista-social':['vista-social','buffer'],
'searchanise-pricing-shopify-search-guide':['searchanise-home'],
'how-to-use-scrape-do-api-tutorial':['scrape-do-docs'],
'how-to-make-a-valentines-video-with-ai':['pixverse','vidu','pexo'],
'how-to-make-a-valentines-card-with-ai':['getimg','pixazo','tapnow'],
'how-to-add-captions-to-short-videos':['submagic','opusclip','crayo'],
'how-to-make-a-valentines-day-sale-ad-with-ai':['higgsfield','joggai','arcads','getimg'],
'how-to-take-meeting-notes-with-ai':['krisp','notta'],
'how-to-make-an-ai-headshot':['getimg'],
'how-to-make-a-coloring-book-for-kdp-with-ai':['getimg','bookbolt','canva'],
'how-to-make-a-kdp-book-cover-with-ai':['getimg','bookbolt','canva'],
'how-to-make-a-gantt-chart':['xmind','mindmanager'],
'how-to-make-a-study-guide-with-ai':['jenni','popai','xmind'],
'how-to-make-a-book-trailer-with-ai':['pixverse','vidu','fliki','invideo'],
'how-to-plan-your-year-with-ai':['xtiles','xmind','mindmanager','genspark'],
'how-to-plan-valentines-social-posts-with-ai':['vista-social','getimg','pixverse'],
'how-to-turn-a-drawing-into-a-3d-model-with-ai':['tripo','meshy','rodin'],
'how-to-start-a-wordpress-blog':['bluehost'],
'how-to-start-a-podcast-with-ai-tools':['krisp','notta','opusclip','submagic'],
'how-to-learn-graphic-design-online':['domestika','skillshare'],
'how-to-make-a-youtube-thumbnail-with-ai':['getimg','canva'],
'how-to-make-a-logo-with-ai':['getimg','chatgpt','canva'],
'how-to-make-a-3d-logo-with-ai':['tripo','meshy','rodin'],
'how-to-animate-a-photo-with-ai':['pixverse','vidu'],
'how-to-make-an-ai-avatar-video':['joggai','videogen'],'how-to-record-a-screen-tutorial-video':['focusee','kommodo'],
'how-to-rig-and-animate-a-3d-character-with-ai':['tripo','meshy'],'how-to-make-a-3d-product-model-for-ar-with-ai':['meshy','tripo'],
'personalized-3d-printed-valentines-gift-with-ai':['tripo-shop','jujubit'],
'how-to-make-a-3d-model-of-your-pet-with-ai':['tripo','meshy','rodin'],
'how-to-start-a-faceless-youtube-channel-with-ai':['fliki','invideo','crayo','submagic'],'how-to-make-a-3d-avatar-of-yourself-with-ai':['tripo','rodin','meshy'],
'how-to-make-a-3d-printed-keychain-with-ai':['tripo','meshy','blender-3d-print-toolbox'],'how-to-make-a-music-video-with-ai':['getimg','pixverse','vidu','submagic'],
}
for p,sl in COVERS.items():
    cv2.imwrite(f'public/img/covers/{p}.jpg', single(sl[0]) if len(sl)==1 else grid(sl), [cv2.IMWRITE_JPEG_QUALITY,86])
    old=f'public/img/covers/{p}.svg'
    if os.path.exists(old): os.remove(old)

