/**
 * @param {string} homepage
 */
var BrowserHistory = function (homepage) {
     this.bac = [homepage];
     this.forw = [];
};

/** 
 * @param {string} url
 * @return {void}
 */
BrowserHistory.prototype.visit = function (url) {
    this.bac.push(url);
    this.forw = [];
};

/** 
 * @param {number} steps
 * @return {string}
 */
BrowserHistory.prototype.back = function (steps) {
    let cnt = 0;
    while (cnt < steps) {
        if (this.bac.length - 1) {
            const pop = this.bac.pop();
            this.forw.push(pop);
        }
        cnt++;
    }
    //console.log("after back", "b:", this.bac, "f:", this.forw)
    return this.bac[this.bac.length - 1];
};

/** 
 * @param {number} steps
 * @return {string}
 */
BrowserHistory.prototype.forward = function (steps) {
    let cnt = 0;
    while (cnt < steps) {
        if (this.forw.length >= 1) {
            const pop = this.forw.pop();
            this.bac.push(pop);
        }
        cnt++;
    }
    //console.log("after forw", "b:", this.bac, "f:", this.forw)
    return this.bac[this.bac.length - 1];
};

/** 
 * Your BrowserHistory object will be instantiated and called as such:
 * var obj = new BrowserHistory(homepage)
 * obj.visit(url)
 * var param_2 = obj.back(steps)
 * var param_3 = obj.forward(steps)
 */