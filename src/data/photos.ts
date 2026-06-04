export type Photo = {
  id: string
  title: string
  description: string
  album: 'all' | 'nature' | 'urban' | 'portrait' | 'abstract'
  gradient: string
  width: number
  height: number
}

export const PHOTOS: Photo[] = [
  {
    id: 'photo-1',
    title: 'Morning Light',
    description: 'Golden hour over the hills',
    album: 'nature',
    gradient: 'linear-gradient(135deg, #C4956A 0%, #7A5C3E 100%)',
    width: 400,
    height: 500,
  },
  {
    id: 'photo-2',
    title: 'Urban Geometry',
    description: 'Architecture in the city',
    album: 'urban',
    gradient: 'linear-gradient(135deg, #9E9488 0%, #6B7B4F 100%)',
    width: 500,
    height: 400,
  },
  {
    id: 'photo-3',
    title: 'Forest Walk',
    description: 'Serene moments in nature',
    album: 'nature',
    gradient: 'linear-gradient(135deg, #6B7B4F 0%, #4A3728 100%)',
    width: 400,
    height: 400,
  },
  {
    id: 'photo-4',
    title: 'Portrait Study',
    description: 'Character and light',
    album: 'portrait',
    gradient: 'linear-gradient(135deg, #C4956A 0%, #B85C38 100%)',
    width: 350,
    height: 500,
  },
  {
    id: 'photo-5',
    title: 'City Lights',
    description: 'Evening in the metropolis',
    album: 'urban',
    gradient: 'linear-gradient(135deg, #4A3728 0%, #7A5C3E 100%)',
    width: 500,
    height: 350,
  },
  {
    id: 'photo-6',
    title: 'Abstract Patterns',
    description: 'Colors in motion',
    album: 'abstract',
    gradient: 'linear-gradient(135deg, #B85C38 0%, #9E9488 100%)',
    width: 400,
    height: 400,
  },
  {
    id: 'photo-7',
    title: 'Wilderness',
    description: 'Untamed landscapes',
    album: 'nature',
    gradient: 'linear-gradient(135deg, #E8DCC8 0%, #C4956A 100%)',
    width: 450,
    height: 350,
  },
  {
    id: 'photo-8',
    title: 'Street Corner',
    description: 'Daily life observed',
    album: 'urban',
    gradient: 'linear-gradient(135deg, #DDD0BC 0%, #7A5C3E 100%)',
    width: 400,
    height: 450,
  },
]
