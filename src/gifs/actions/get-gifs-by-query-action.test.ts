import { describe, test, expect } from "vitest";
import { getGifsByQuery } from "./get-gifs-by-query-action";
import AxiosMockAdapter from "axios-mock-adapter";
import { giphyApi } from "../api/giphy.api";


describe("getGifsbyQuery", () => {
 
    const Axiosmock  = new AxiosMockAdapter(giphyApi)

    /*  test("should retirn a lit of gifs", async () => {
        const gifs = await getGifsByQuery('test');
        const [gif1] = gifs

        expect(gif1).toStrictEqual({
            id: expect.any(String),
            height: expect.any(Number),
            width: expect.any(Number),
            title: expect.any(String),
            url:  expect.any(String),
        });
    }); */

    test("should return a list of gifs",async () => {
        Axiosmock.onGet('/search').reply(200,[1, 20, 80]);

        const gifs = await getGifsByQuery('goku');

        console.log(gifs)
    })
});