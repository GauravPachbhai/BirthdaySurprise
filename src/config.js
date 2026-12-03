import danceVideo1 from './assets/videos/Video1.mp4'
import danceVideo2 from './assets/videos/Video2.mp4'
import danceVideo3 from './assets/videos/video3.mp4'
import songAudio from './assets/Audios/Audio1.mp3'
import endSongAudio from './assets/Audios/Aud2.mp3'

export const NAME = 'Poonam '
export const WISH = 'Wishing you a day full of joy, laughter, and all your favorite things.'

const storyPhotoCaptions = {
	'photo-01': 'Our First photo',
	'photo-02': 'Strugeling to pose',
    'photo-03': 'Sun kissed moments together',
    'photo-04': 'Hug that never ends',
    'photo-05': 'Aesthetic couple photo',
    'photo-06': 'Holding hands never to let go',
    'photo-07': 'First trip together',
    'photo-08': 'After commitment, a little celebration',
    'photo-09': 'monkey couple',
    'photo-10': 'Night walks and talks',
    'photo-11': 'Kiss stealing moments',
    'photo-12': 'Confessions interview vlog',
    'photo-13': 'moments that we miss this year',
}

export const STORY_MEDIA = Object.entries(import.meta.glob('./assets/Photos/photo-*.{jpg,jpeg,png,webp,mp4,webm,mov}', {
	eager: true,
	import: 'default',
}))
	.map(([path, src]) => {
		const filename = path.split('/').pop()
		const match = filename.match(/^photo-(\d+)\./i)
		const number = Number(match?.[1])
		const key = `photo-${String(number).padStart(2, '0')}`
		const isVideo = /\.(mp4|webm|mov)$/i.test(filename)
		return {
			number,
			src,
			type: isVideo ? 'video' : 'photo',
			caption: storyPhotoCaptions[key] ?? (isVideo ? 'A little video memory.' : 'Add a short caption for this memory.'),
		}
	})
	.filter((photo) => photo.number >= 1)
	.sort((first, second) => first.number - second.number)

export const STORY_PHOTOS = STORY_MEDIA.filter((media) => media.type === 'photo')

export const QUIZ_QUESTIONS = [
	{ prompt: 'Where did we first meet?', choices: ['At the movie theater 🎬', 'At a café on your birthday ☕', 'On the bridge 🌉'], answer: 0 },
	{ prompt: 'What was our first proper date?', choices: ['Lohagad Fort 🏰', 'At the movies 🎥', 'A long walk and a talk 🚶‍♀️💬'], answer: 0 },
	{ prompt: 'Which little treat feels most like us?', choices: ['Ice cream 🍦', 'Chocolate 🍫', 'Hot coffee ☕'], answer: 0 },
	{ prompt: 'Who is more likely to suggest one more photo?', choices: ['You 📸', 'Me 🤳', 'Both of us, obviously 💕'], answer: 0 },
	{ prompt: 'Where should our next little adventure take us?', choices: ['Kedarnath 🏔️', 'Konkan 🏖️', 'Anywhere together 💖'], answer: 0 },
]

export const VIDEO_CHOICES = [
	{ title: 'Our dance, take one', src: danceVideo1 },
	{ title: 'Couple reel', src: danceVideo2 },
	{ title: 'Tere Naina', src: danceVideo3 },
]

export const SONG_TITLE = 'A song that makes me think of you '
export const SONG_SRC = songAudio

export const ENDSONG_TITLE = 'Second song after so much begging'
export const ENDSONG_SRC = endSongAudio


export const LETTER_LINES = [
  'My dearest Poonam,',
  'First of all Thank you—and your parents—for bringing someone as wonderful as you into the world. 🌷',
  'I still remember seeing you for the first time, heart racing and wondering what to say. Meeting you became one of the most beautiful things in my life, and I feel lucky for the connection we share. 💖',
  'Your smile, laughter, kindness, and all the little things that make you YOU turn ordinary days into memories I want to keep forever. ✨',
  'I want to share life’s adventures, silly moments, and difficult days with you—to celebrate your wins, hold your hand, and keep making memories together. 🥰',
  'I can’t promise every day will be perfect, but I promise to be there through it all and keep choosing you.',
  'Happy birthday, my angel! May the year ahead bring you joy, love, success, and everything your heart wishes for. 🎂',
  'I love you more than words can say, and hope we celebrate many birthdays side by side.',
  'All my love, today and always. ❤️'
];
