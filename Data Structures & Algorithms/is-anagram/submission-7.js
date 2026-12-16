class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let s1 = s.split('').toSorted();
        let s2 = t.split('').toSorted();
        if (s1.length === s2.length) {
            for (let i = 0; i < s1.length; i++) {
                if (s1[i] !== s2[i])
                    return false
                }
            }
        else {
            return false
        }
        return true
    }
}
