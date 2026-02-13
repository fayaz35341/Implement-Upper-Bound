/**
 * @param {number[]} arr
 * @param {number} target
 * @returns {number}
 */

class Solution {
    upperBound(arr, target) {
        // code here
        let n=arr.length
        let L=0
        let H=n-1
        let ans=n
        while (H>=L){
            let mid=Math.floor((L+H)/2)
            if (arr[mid]>target){
                ans=mid
                H=mid-1
            }
            else{
                L=mid+1
            }
        }
        return ans
    }
}
