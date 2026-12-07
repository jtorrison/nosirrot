/**
 * Discography, pulled from Apple Music's public catalog (iTunes lookup for
 * artist 1385838647) on 7 Dec 2026. Cover art is served by Apple's image CDN;
 * swap `art` for a local /media file any time.
 * `id` is the Apple Music album ID; each release links to album.link (Odesli),
 * which lists every platform (Spotify, Apple Music, YouTube, SoundCloud…).
 * To add a release: copy a line, newest first.
 */
export type Release = { title: string; feat?: string; date: string; id: string; art: string; appearsOn?: string };

const A = (path: string) => `https://is1-ssl.mzstatic.com/image/thumb/${path}/artwork.jpg`;

export const releases: Release[] = [
  { title: 'Fallout', feat: 'JAYNE', date: '2026-05-15', id: '1896403119', art: A('Music211/v4/91/d2/6d/91d26d4c-3b45-b41e-95db-490f11fae55d') },
  { title: 'Be Yours', feat: 'Seph.ee', date: '2025-04-25', id: '1807237530', art: A('Music211/v4/01/a8/3a/01a83a52-19c0-25e5-7f5c-117b75a4c8ea') },
  { title: 'Front Door', date: '2024-12-06', id: '1795318039', art: A('Music211/v4/78/32/61/783261f2-5029-c5f2-bc76-078b37ac9e51'), appearsOn: 'JAYNE feat. NOSIRROT' },
  { title: 'Life Is Good', date: '2024-10-18', id: '1771243010', art: A('Music211/v4/1e/e6/1b/1ee61b6b-8780-012a-d186-609a9fc1e042') },
  { title: 'Breathe', date: '2024-05-31', id: '1747217439', art: A('Music221/v4/74/8f/f1/748ff1e4-878a-2e06-669e-6e10bdd42850') },
  { title: "Runnin'", feat: 'MIRACLE', date: '2023-09-08', id: '1704073893', art: A('Music126/v4/f4/48/91/f44891cc-b43d-a6cf-bf96-30e69aa27568') },
  { title: 'With The Blame', feat: 'JAYNE', date: '2023-05-05', id: '1678735749', art: A('Music116/v4/52/98/53/529853f4-5f62-0b55-5238-7b0c922a273f') },
  { title: 'See Ur Face', feat: 'JAYNE', date: '2023-04-07', id: '1678729483', art: A('Music116/v4/82/7d/9d/827d9d80-2fbf-3e3c-f699-ae69c8971cc8') },
  { title: 'I Need You in My Life', date: '2022-08-12', id: '1634465801', art: A('Music122/v4/e6/da/cf/e6dacf3e-fefd-a672-6fb3-70857994b69b') },
  { title: 'Drifter', feat: 'JAYNE', date: '2022-05-20', id: '1620406033', art: A('Music112/v4/30/85/97/30859769-5c44-af21-7616-5ccfa55e2398') },
  { title: 'Fallen Rainbows', date: '2021-09-02', id: '1582366068', art: A('Music125/v4/64/19/bf/6419bfbf-7885-c115-8ac0-e2a5a1703a0b') },
  { title: 'Feel Good Machine', date: '2021-06-18', id: '1570544745', art: A('Music125/v4/7d/22/74/7d227492-7180-39a3-c1b8-c3bfa2063cbf') },
  { title: 'Chance For Love', feat: 'MIRACLE', date: '2021-03-25', id: '1557587092', art: A('Music124/v4/ad/6a/f1/ad6af182-1c00-ad08-f515-a7c3bcb836c2') },
  { title: 'Rosy', date: '2021-03-05', id: '1554894922', art: A('Music124/v4/44/c5/8c/44c58c9a-b518-4863-356c-d3cb5ac6f796') },
  { title: 'Dusk', date: '2021-01-22', id: '1549279193', art: A('Music114/v4/1b/2a/00/1b2a004d-ff70-13e7-1614-64995ddc2ba9') },
  { title: 'Kind Words Cost Nothing', date: '2020-08-28', id: '1528904399', art: A('Music114/v4/61/12/f8/6112f8ac-e75c-8b1b-07f8-7c287d35c587') },
  { title: "It's Ok", feat: 'Lowjack', date: '2020-07-08', id: '1521154729', art: A('Music113/v4/7c/38/d9/7c38d9ed-3b39-6b44-723e-ecd3e65799df') },
  { title: 'Lose Your Control (Stuck on You)', feat: 'Sephee', date: '2020-06-12', id: '1518180857', art: A('Music113/v4/9e/a7/75/9ea775b7-c8b5-2e59-a11b-bb2dadb9e41b') },
  { title: 'Ultraviolet', date: '2020-05-18', id: '1514034032', art: A('Music113/v4/03/f2/bd/03f2bdb4-8535-0c69-e65b-b356a7b53523') },
  { title: 'Another Place & Time', date: '2020-05-07', id: '1512348145', art: A('Music123/v4/d0/96/4e/d0964e7f-9f27-6ae1-4e46-f448ee89575f') },
  { title: '5am', feat: 'Sane', date: '2020-04-15', id: '1509413925', art: A('Music123/v4/0e/67/b0/0e67b0b8-65b5-478f-3f99-fab6ee304122') },
  { title: "I Won't Let You Go", date: '2020-04-04', id: '1506406253', art: A('Music113/v4/16/48/f6/1648f685-bc53-b62a-bb47-fdeb48bf083c') },
  { title: 'My Love Letter to Rezz', date: '2019-12-29', id: '1493136281', art: A('Music123/v4/41/ce/fe/41cefe4d-6c77-0a09-519c-80612db36fed') },
  { title: 'Leftfield', date: '2018-07-19', id: '1414968784', art: A('Music118/v4/20/84/68/208468c2-bd88-f0a3-04be-c9c60121d2a8') },
  { title: 'Borealis', date: '2018-05-17', id: '1387959751', art: A('Music125/v4/d3/0e/a1/d30ea1e7-0e14-2af0-2e99-7b4c1daf8837') },
  { title: 'Only One', feat: 'Bronz', date: '2018-05-17', id: '1386556994', art: A('Music125/v4/4a/db/4e/4adb4ebe-1660-c2d7-fa35-0d2a08e2104e') },
  { title: 'Generation', date: '2018-05-17', id: '1385964178', art: A('Music125/v4/49/59/62/4959625b-4172-63ff-29b0-d34b7cb301da') },
  { title: 'Promise', date: '2018-05-17', id: '1385950032', art: A('Music125/v4/62/9a/6c/629a6c01-153b-2364-25da-7dd4fe46be1a') },
];

export const releaseLink = (r: Release) => `https://album.link/i/${r.id}`;
export const cover = (r: Release, px: number) => `${r.art}/${px}x${px}bb.jpg`;
