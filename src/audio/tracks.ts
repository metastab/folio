import artBam from '../assets/coverArt/baM.png'
import artExamAfterparty from '../assets/coverArt/Exam afterparty.png'
import artJuicy from '../assets/coverArt/Juicy.png'
import artKickas from "../assets/coverArt/KICKA's.png"
import artPianoPiece from '../assets/coverArt/piano piece.png'
import artSomethinExt from "../assets/coverArt/somethin' ext.png"
import artSoothe from '../assets/coverArt/soothe.png'
import artSunday from '../assets/coverArt/Sunday.png'
import artTwinnin from '../assets/coverArt/twinnin.png'
import artWaitin from "../assets/coverArt/Waitin'.png"

import opusBam from '../assets/music/opus/baM.opus'
import opusExamAfterparty from '../assets/music/opus/Exam_afterparty.opus'
import opusJuicy from '../assets/music/opus/Juicy.opus'
import opusKickas from '../assets/music/opus/KICKA_s.opus'
import opusPianoPiece from '../assets/music/opus/piano-piece.opus'
import opusSomethinExt from '../assets/music/opus/somethin_ext.opus'
import opusSoothe from '../assets/music/opus/soothe.opus'
import opusSunday from '../assets/music/opus/Sunday.opus'
import opusTwinnin from '../assets/music/opus/twinnin.opus'
import opusWaitin from '../assets/music/opus/Waitin_.opus'

import mp3Bam from '../assets/music/mp3/baM.mp3'
import mp3ExamAfterparty from '../assets/music/mp3/Exam_afterparty.mp3'
import mp3Juicy from '../assets/music/mp3/Juicy.mp3'
import mp3Kickas from "../assets/music/mp3/KICKA's.mp3"
import mp3PianoPiece from '../assets/music/mp3/piano-piece.mp3'
import mp3SomethinExt from '../assets/music/mp3/somethin_ext.mp3'
import mp3Sunday from '../assets/music/mp3/Sunday.mp3'
import mp3Twinnin from '../assets/music/mp3/twinnin.mp3'
import mp3Waitin from "../assets/music/mp3/Waitin'.mp3"

export interface TrackItem {
  id: string
  index: string
  title: string
  artist: string
  artworkSrc: string
  opusSrc: string
  mp3Src?: string
}

export const PORTFOLIO_TRACKS: TrackItem[] = [
  {
    id: 'bam',
    index: '01',
    title: 'baM',
    artist: 'metastab',
    artworkSrc: artBam,
    opusSrc: opusBam,
    mp3Src: mp3Bam,
  },
  {
    id: 'exam-afterparty',
    index: '02',
    title: 'Exam afterparty',
    artist: 'metastab',
    artworkSrc: artExamAfterparty,
    opusSrc: opusExamAfterparty,
    mp3Src: mp3ExamAfterparty,
  },
  {
    id: 'juicy',
    index: '03',
    title: 'Juicy',
    artist: 'metastab',
    artworkSrc: artJuicy,
    opusSrc: opusJuicy,
    mp3Src: mp3Juicy,
  },
  {
    id: 'kickas',
    index: '04',
    title: "KICKA's",
    artist: 'metastab',
    artworkSrc: artKickas,
    opusSrc: opusKickas,
    mp3Src: mp3Kickas,
  },
  {
    id: 'piano-piece',
    index: '05',
    title: 'piano piece',
    artist: 'metastab',
    artworkSrc: artPianoPiece,
    opusSrc: opusPianoPiece,
    mp3Src: mp3PianoPiece,
  },
  {
    id: 'somethin-ext',
    index: '06',
    title: "somethin' ext",
    artist: 'metastab',
    artworkSrc: artSomethinExt,
    opusSrc: opusSomethinExt,
    mp3Src: mp3SomethinExt,
  },
  {
    id: 'soothe',
    index: '07',
    title: 'soothe',
    artist: 'metastab',
    artworkSrc: artSoothe,
    opusSrc: opusSoothe,
  },
  {
    id: 'sunday',
    index: '08',
    title: 'Sunday',
    artist: 'metastab',
    artworkSrc: artSunday,
    opusSrc: opusSunday,
    mp3Src: mp3Sunday,
  },
  {
    id: 'twinnin',
    index: '09',
    title: 'twinnin',
    artist: 'metastab',
    artworkSrc: artTwinnin,
    opusSrc: opusTwinnin,
    mp3Src: mp3Twinnin,
  },
  {
    id: 'waitin',
    index: '10',
    title: "Waitin'",
    artist: 'metastab',
    artworkSrc: artWaitin,
    opusSrc: opusWaitin,
    mp3Src: mp3Waitin,
  },
]
