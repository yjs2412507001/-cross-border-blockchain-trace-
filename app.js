const SupplyChainBlockchain = require('./blockchain');

const chain = new SupplyChainBlockchain();

// 商品注册
chain.addGoodsRecord({
  goodsId: "GOODS001",
  name: "进口生鲜",
  place: "产地登记",
  operator: "产地供应商"
});

// 流转节点：报关
chain.addGoodsRecord({
  goodsId: "GOODS001",
  name: "进口生鲜",
  place: "海关报关",
  operator: "报关企业"
});

// 流转节点：入库
chain.addGoodsRecord({
  goodsId: "GOODS001",
  name: "进口生鲜",
  place: "国内仓储",
  operator: "仓储公司"
});

console.log("整条区块链：", JSON.stringify(chain.chain, null, 2));
console.log("链是否有效：", chain.isChainValid());
console.log("查询 GOODS001 溯源记录：", chain.searchGoods("GOODS001"));
