class Solution:
    def upperBound(self, arr, target):
        # code here
        n=len(arr)
        L=0
        H=n-1
        ans=n
        while H>=L:
            mid=(L+H)//2
            if arr[mid]>target:
                ans=mid
                H=mid-1
            else:
                L=mid+1
        return ans
