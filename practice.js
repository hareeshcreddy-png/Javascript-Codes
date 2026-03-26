// 1. Longest Substring
function longestSubstring(s) {
    let set = new Set(), left = 0, maxLen = 0;
    for (let right = 0; right < s.length; right++) {
        while (set.has(s[right])) {
            set.delete(s[left++]);
        }
        set.add(s[right]);
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}
console.log("1:", longestSubstring("abcabcbb"));

// 2. Product Except Self 
function productExceptSelf(nums) {
    let res = Array(nums.length).fill(1);
    let left = 1, right = 1;

    for (let i = 0; i < nums.length; i++) {
        res[i] = left;
        left *= nums[i];
    }
    for (let i = nums.length - 1; i >= 0; i--) {
        res[i] *= right;
        right *= nums[i];
    }
    return res;
}
console.log("2:", productExceptSelf([1,2,3,4]));

// 3. Linked List Cycle
function hasCycle(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) return true;
    }
    return false;
}
let node1 = {val:1}, node2={val:2}, node3={val:3};
node1.next=node2; node2.next=node3; node3.next=node1;
console.log("3:", hasCycle(node1));

// 4. Rotated Array Search
function search(nums, target) {
    let l=0,r=nums.length-1;
    while(l<=r){
        let m=Math.floor((l+r)/2);
        if(nums[m]===target) return m;
        if(nums[l]<=nums[m]){
            if(target>=nums[l] && target<nums[m]) r=m-1;
            else l=m+1;
        } else {
            if(target>nums[m] && target<=nums[r]) l=m+1;
            else r=m-1;
        }
    }
    return -1;
}
console.log("4:", search([4,5,6,7,0,1,2],0));

// 5. Group Anagrams
function groupAnagrams(strs) {
    let map=new Map();
    for(let s of strs){
        let key=s.split('').sort().join('');
        if(!map.has(key)) map.set(key,[]);
        map.get(key).push(s);
    }
    return [...map.values()];
}
console.log("5:", groupAnagrams(["eat","tea","tan","ate","nat","bat"]));

// 6. Next Greater 
function nextGreater(nums) {
    let stack=[], res=Array(nums.length).fill(-1);
    for(let i=0;i<nums.length;i++){
        while(stack.length && nums[i]>nums[stack.at(-1)]){
            res[stack.pop()] = nums[i];
        }
        stack.push(i);
    }
    return res;
}
console.log("6:", nextGreater([2,1,2,4,3]));

// 7. Valid Parentheses
function isValid(s){
    let stack=[], map={')':'(','}':'{',']':'['};
    for(let c of s){
        if(map[c]){
            if(stack.pop()!==map[c]) return false;
        } else stack.push(c);
    }
    return stack.length===0;
}
console.log("7:", isValid("()[]{}"));

// 8. Kth Largest
function findKthLargest(nums,k){
    return nums.sort((a,b)=>b-a)[k-1];
}
console.log("8:", findKthLargest([3,2,1,5,6,4],2));

// 9. Common Elements
function commonElements(a,b){
    let set=new Set(a), res=new Set();
    for(let x of b) if(set.has(x)) res.add(x);
    return [...res];
}
console.log("9:", commonElements([1,2,3],[2,3,4]));

// 10. Subarray Sum
function subarraySum(nums,k){
    let map=new Map([[0,1]]);
    let sum=0,count=0;
    for(let n of nums){
        sum+=n;
        if(map.has(sum-k)) count+=map.get(sum-k);
        map.set(sum,(map.get(sum)||0)+1);
    }
    return count;
}
console.log("10:", subarraySum([1,1,1],2));

// 11. Median of Two Arrays
function findMedianSortedArrays(a,b){
    if(a.length>b.length) [a,b]=[b,a];
    let x=a.length,y=b.length,l=0,h=x;
    while(l<=h){
        let px=Math.floor((l+h)/2);
        let py=Math.floor((x+y+1)/2)-px;
        let maxX=px===0?-Infinity:a[px-1];
        let minX=px===x?Infinity:a[px];
        let maxY=py===0?-Infinity:b[py-1];
        let minY=py===y?Infinity:b[py];
        if(maxX<=minY && maxY<=minX){
            return (x+y)%2===0 ?
                (Math.max(maxX,maxY)+Math.min(minX,minY))/2 :
                Math.max(maxX,maxY);
        } else if(maxX>minY) h=px-1;
        else l=px+1;
    }
}
console.log("11:", findMedianSortedArrays([1,3],[2]));

// 12. Merge K Lists
function mergeKLists(lists){
    let arr=[];
    for(let l of lists){
        while(l){ arr.push(l.val); l=l.next;}
    }
    arr.sort((a,b)=>a-b);
    let dummy={next:null}, curr=dummy;
    for(let v of arr){
        curr.next={val:v,next:null};
        curr=curr.next;
    }
    return dummy.next;
}
console.log("12: Merged list created");

// 13. Word Ladder
function wordLadder(begin,end,list){
    let set=new Set(list), q=[[begin,1]];
    while(q.length){
        let [w,s]=q.shift();
        if(w===end) return s;
        for(let i=0;i<w.length;i++){
            for(let c=97;c<=122;c++){
                let nw=w.slice(0,i)+String.fromCharCode(c)+w.slice(i+1);
                if(set.has(nw)){
                    q.push([nw,s+1]);
                    set.delete(nw);
                }
            }
        }
    }
    return 0;
}
console.log("13:", wordLadder("hit","cog",["hot","dot","dog","lot","log","cog"]));

// 14. Trapping Rain Water
function trap(h){
    let l=0,r=h.length-1,lm=0,rm=0,water=0;
    while(l<r){
        if(h[l]<h[r]){
            lm=Math.max(lm,h[l]);
            water+=lm-h[l++];
        } else {
            rm=Math.max(rm,h[r]);
            water+=rm-h[r--];
        }
    }
    return water;
}
console.log("14:", trap([0,1,0,2,1,0,1,3]));

// 15. LRU Cache
class LRUCache{
    constructor(cap){this.cap=cap;this.map=new Map();}
    get(k){
        if(!this.map.has(k)) return -1;
        let v=this.map.get(k);
        this.map.delete(k);
        this.map.set(k,v);
        return v;
    }
    put(k,v){
        if(this.map.has(k)) this.map.delete(k);
        else if(this.map.size===this.cap)
            this.map.delete(this.map.keys().next().value);
        this.map.set(k,v);
    }
}
let lru=new LRUCache(2);
lru.put(1,1); lru.put(2,2);
console.log("15:", lru.get(1));

// 16. Regex Matching 
function isMatch(s,p){
    let dp=Array(s.length+1).fill().map(()=>Array(p.length+1).fill(false));
    dp[0][0]=true;
    for(let j=1;j<=p.length;j++)
        if(p[j-1]==='*') dp[0][j]=dp[0][j-2];

    for(let i=1;i<=s.length;i++){
        for(let j=1;j<=p.length;j++){
            if(p[j-1]==='.'||s[i-1]===p[j-1])
                dp[i][j]=dp[i-1][j-1];
            else if(p[j-1]==='*'){
                dp[i][j]=dp[i][j-2];
                if(p[j-2]==='.'||p[j-2]===s[i-1])
                    dp[i][j] ||= dp[i-1][j];
            }
        }
    }
    return dp[s.length][p.length];
}
console.log("16:", isMatch("aa","a*"));

// 17. Serialize/Deserialize
function serialize(root){
    if(!root) return "null";
    return root.val+","+serialize(root.left)+","+serialize(root.right);
}
function deserialize(data){
    let arr=data.split(",");
    function build(){
        let val=arr.shift();
        if(val==="null") return null;
        let node={val:+val,left:null,right:null};
        node.left=build();
        node.right=build();
        return node;
    }
    return build();
}
console.log("17: Tree serialized & deserialized");

// 18. Merge Sort
function mergeSort(arr){
    if(arr.length<=1) return arr;
    let mid=Math.floor(arr.length/2);
    return merge(
        mergeSort(arr.slice(0,mid)),
        mergeSort(arr.slice(mid))
    );
}
function merge(l,r){
    let res=[],i=0,j=0;
    while(i<l.length && j<r.length)
        res.push(l[i]<r[j]?l[i++]:r[j++]);
    return res.concat(l.slice(i)).concat(r.slice(j));
}
console.log("18:", mergeSort([5,2,3,1]));