import test from "node:test";
import assert from "node:assert/strict";
import {orderMedia} from "../components/schools/mediaOrder.ts";
const rows=["football","basketball","campus","any"].map(season=>({kind:"photo",season,priority:0}));
test("all twelve months and stable manual order",()=>{
  for(let i=1;i<=12;i++){
    const {photos}=orderMedia(rows,i);
    assert.equal(photos[0].season,i<=4?"basketball":i<=6?"campus":"football");
    assert.equal(photos.length,4);
    assert.equal(photos[1].season,"any");
  }
});
test("logo separated, priority honored and empty fallback",()=>{
  assert.deepEqual(orderMedia([],5),{photos:[],logo:undefined});
  const logo={kind:"logo",priority:2};
  const hero={...rows[0],priority:3};
  const result=orderMedia([...rows,hero,logo],11);
  assert.equal(result.logo,logo);
  assert.equal(result.photos[0],hero);
  assert.equal(result.photos.length,5);
  assert.deepEqual(orderMedia([hero],4).photos,[hero]);
});