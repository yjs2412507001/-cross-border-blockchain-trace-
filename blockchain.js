const crypto = require('crypto');

class Block {
  constructor(index, timestamp, data, previousHash) {
    this.index = index;
    this.timestamp = timestamp;
    this.data = data; // 存放商品溯源信息
    this.previousHash = previousHash;
    this.hash = this.calculateHash();
  }

  calculateHash() {
    const str = this.index + this.timestamp + JSON.stringify(this.data) + this.previousHash;
    return crypto.createHash('sha256').update(str).digest('hex');
  }
}

class SupplyChainBlockchain {
  constructor() {
    this.chain = [this.createGenesisBlock()];
  }

  // 创世块
  createGenesisBlock() {
    return new Block(0, Date.now(), { info: "创世区块，跨境溯源链起点" }, "0");
  }

  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  addGoodsRecord(goodsData) {
    const newBlock = new Block(
      this.chain.length,
      Date.now(),
      goodsData,
      this.getLatestBlock().hash
    );
    this.chain.push(newBlock);
  }

  // 校验整条链有没有被篡改
  isChainValid() {
    for (let i = 1; i < this.chain.length; i++) {
      const current = this.chain[i];
      const prev = this.chain[i - 1];
      if (current.hash !== current.calculateHash()) return false;
      if (current.previousHash !== prev.hash) return false;
    }
    return true;
  }

  // 根据商品编号查询全部流转记录
  searchGoods(goodsId) {
    return this.chain.filter(block => block.data.goodsId === goodsId);
  }
}

module.exports = SupplyChainBlockchain;
