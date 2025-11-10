export interface Games{
   gameId:string
   gameName:string
   description:string
   developer:string
   releaseYear:string
   gameGenreId:string
   gameGenre:GameGenre
   achievements:Achievements[]
}


export interface GameGenre{
    gameGenreId:string
    genreName:string
    description:string
    popularity:string
}

export interface Achievements{
      achievementId:string
      achievementName:string
      badge:string
      difficulty:string
      reward:string
      gameId:string
}


export interface GameDTO{
   gameName:string
   description:string
   developer:string
   releaseYear:string
   gameGenreId:string
}