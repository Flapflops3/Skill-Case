const $=id=>document.getElementById(id)
const lang=new URLSearchParams(location.search).get('lang'),l=['zh','ja'].includes(lang)?lang:'en'
const t=(en,zh,ja)=>({en,zh,ja})[l]
document.documentElement.lang=t('en','zh-Hans','ja')
document.querySelector('nav a[href="?lang='+l+'"]').setAttribute('aria-current','page')
const url='https://github.com/Flapflops3/Skill-Case/blob/main/',suffix=l==='en'?'.md':'.'+l+'.md'
$('guide').href=url+'README'+suffix
$('install').href=url+'docs/INSTALL'+suffix
const play=t('Play','播放','再生'),stop=t('Pause','暂停','一時停止')
const copy=t('Copy prompt','复制提示词','指示文をコピー')
const labels={
title:t('Try a Skill in motion','动手试一张卡','カードを動かそう'),
lead:t('Drag the posters to the left. Watch 04 shrink as 05 opens up. Stop halfway and check the gap between them','向左拖动画面，观察 04 缩窄、05 展开。停在一半，看看两张海报之间的空隙','ポスターを左にドラッグすると、04 が縮んで 05 が広がります。中間で止めて、2 枚の隙間に注目してください'),
download:t('Download for Windows','下载 Windows 版','Windows 版を入手'),guide:t('User guide','使用手册','使い方'),install:t('Installation','安装说明','インストール'),
note:t('Interactive preview from the desktop app · No uploads or AI calls','桌面版实录，可逐帧拖动 · 不上传素材，不调用 AI','デスクトップ版の操作画面をコマ送りで体験できます。アップロードや AI への送信はありません'),
trial:t('CAROUSEL  /  PREVIEW','轮播卡片  /  试用','カルーセル  /  体験版'),play,mid:t('Halfway','停在中点','中間'),copy,
prompt:t('Build a draggable carousel of nine posters. As one shrinks, give its lost width to the next. Keep the gap at 4 px and crop the artwork without stretching it. Test the midpoint and reverse the drag','做一个可拖动的九张海报轮播。前一张缩窄多少，后一张就加宽多少。间距固定为 4 px，图片居中裁切，保持比例。检查中点和反向拖动','9 枚のポスターを左右にドラッグできるようにしてください。1 枚が縮んだ幅だけ隣を広げ、間隔は 4 px に固定します。画像は中央で切り抜き、縦横比を保ちます。中間位置と逆方向の操作も確認してください'),
tour:t('Inside the case','打开卡带盒','ケースの使い方')
}
for(const [id,val] of Object.entries(labels))$(id).textContent=val
document.title='Skill Case · '+labels.title
const seek=$('seek'),view=$('display')
seek.setAttribute('aria-label',labels.trial)
view.setAttribute('aria-label',labels.lead)
let animation,drag
function paint(i){
 i=Math.min(32,Math.max(0,Math.round(i)))
 view.style.backgroundPosition=i%3*50+'% '+Math.floor(i/3)*10+'%'
 seek.value=i
 $('out').textContent=String(Math.round(i*100/32)).padStart(2,'0')+'%'
}
function pause(){cancelAnimationFrame(animation);animation=null;$('play').textContent=play}
seek.oninput=()=>{pause();paint(+seek.value)}
$('mid').onclick=()=>{pause();paint(16)}
$('play').onclick=()=>{
 if(animation)return pause()
 let from=+seek.value===32?0:+seek.value,start=performance.now()
 $('play').textContent=stop
 function tick(now){let i=from+(now-start)/80;paint(i);if(i>=32)pause();else animation=requestAnimationFrame(tick)}
 animation=requestAnimationFrame(tick)
}
view.onpointerdown=e=>{if(!e.isPrimary||e.button)return;pause();view.setPointerCapture(e.pointerId);drag=[e.clientX,+seek.value,e.pointerId]}
view.onpointermove=e=>{if(drag&&drag[2]===e.pointerId)paint(drag[1]+(drag[0]-e.clientX)*96/view.clientWidth)}
view.onlostpointercapture=()=>drag=null
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(labels.prompt);$('status').textContent=t('Copied','已复制','コピーしました')}
 catch{const r=document.createRange();r.selectNodeContents($('prompt'));getSelection().removeAllRanges();getSelection().addRange(r);$('status').textContent=t('Copy the selected text','请复制所选文字','選択した文をコピーしてください')}
}
if(l!=='en')view.style.backgroundImage='url(media/handoff-'+l+'.webp)'
const pages=[
 ['case',t('Find','找卡','探す'),t('Choose SKL-001 at the top left. Use the star below it to save it, then the star in the toolbar to see only your favorites','左上角第一张是 SKL-001。点卡带下方的星标收藏，点工具栏的星标只看收藏','左上の SKL-001 を選びます。カード下の星でお気に入りに登録し、上部の星で絞り込めます')],
 ['card',t('Use','使用','使う'),t('Press the red play button to try the interaction. Use Copy prompt to take the instructions into your coding agent and add a task','红色播放键打开交互演示。点复制提示词，粘贴到编程助手，再补充具体任务','赤い再生ボタンで動きを確認できます。指示文をコピーし、コーディングエージェントに貼り付けて依頼を追記します')],
 ['book',t('Handbook','手册','手順書'),t('Click the book on a starter card. Pick a chapter or drag to turn the page. The PDF button opens the same 16 pages for printing','点内置卡带的书本键，选章节或拖动翻页。PDF 键打开同一份 16 页打印版','同梱カードの本のボタンを押し、章を選ぶか、ドラッグしてページをめくります。PDF ボタンで同じ 16 ページを印刷できます')],
 ['import',t('Import','导入','取り込み'),t('Click + and check a public GitHub folder, or choose a local folder with SKILL.md. Read the instructions and file list before confirming','点加号，粘贴公开 GitHub 目录链接并检查，或选择包含 SKILL.md 的本机文件夹。核对指令和文件再确认','＋を押して公開 GitHub フォルダーの URL を確認するか、SKILL.md のあるフォルダーを選びます。指示とファイルを確認して登録します')],
 ['learn',t('Learn','学习','学習'),t('Use the graduation cap to send a source and goal to your configured Codex. Choose Manual for a handbook and inspect the result in Learn','点学士帽，填写素材和目标，勾选翻阅手册后交给已配置的 Codex。回到学习窗口检查结果','学帽ボタンで素材と目的を入力し、マニュアルを選んで設定済みの Codex に送ります。学習画面で結果を確認します')],
 ['plan',t('Schedule','计划','予約'),t('Set a collection URL, frequency and local time. Check the next run after submission. Automated collection processing needs extra setup','填写收藏夹网址、频率和本地时间。提交后核对下次运行时间。自动处理收藏需要额外配置','コレクションの URL、頻度、現地時間を指定し、送信後に次回の実行時刻を確認します。自動処理には追加の設定が必要です')],
 ['tool',t('Tools','工具','ツール'),t('Open the wrench and choose TOL-001 to export frames from a local video with FFmpeg','点左上角扳手，选 TOL-001，用 FFmpeg 从本机视频导出画面','左上のスパナから TOL-001 を開き、FFmpeg で動画からフレームを書き出します')]
]
for(const [name,label,info] of pages){
 const b=document.createElement('button');b.textContent=label;$('steps').append(b)
 b.onclick=()=>{for(let x of $('steps').children)x.setAttribute('aria-pressed',x===b?'true':'false');$('shot').alt=label+' · Skill Case';$('shot').src='media/'+l+'-'+name+'.png';$('caption').textContent=info}
}
$('steps').firstChild.click();paint(0)
