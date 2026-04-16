import { CustomHeader } from "./shared/components/CustomHeader"
import { CustomSearchBar } from "./shared/components/CustomSearchBar"
import { PreviousGifsList } from "./gifs/components/PreviousGifsList"
import { GifsList } from "./gifs/components/GifsList"
import { useGifs } from "./gifs/hooks/useGifs"

export const GifsApp = () => {
 
    const {gifs, previousTerms, handleSearchBar, handleTermClicked} = useGifs();
    const { } = useGifs();

    return (
        <>
        {/*| Header */}
            <CustomHeader title="Mis Gifs" />
            {/*| Search */}
            <CustomSearchBar placeholder="Busca tu poderoso Gif" onQuery={handleSearchBar} />
            {/*| Previous List */}
            <PreviousGifsList gifslist={previousTerms} onLabelClicked={handleTermClicked} />
            {/*| Gif List */}
            <GifsList gifs={gifs}/>
        </>
    )
}