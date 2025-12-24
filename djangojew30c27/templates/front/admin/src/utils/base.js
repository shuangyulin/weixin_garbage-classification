const base = {
    get() {
        return {
            url : "http://localhost:8080/djangojew30c27/",
            name: "djangojew30c27",
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/front/h5/index.html'
        };
    },
    getProjectName(){
        return {
            projectName: "基于图像识别的智能垃圾分类系统设计与实现"
        } 
    }
}
export default base
