package cn.wolfcode.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
/* 作用：解决浏览器CORS同源策略拦截问题
 * 适用场景：前端(如Vue)和后端服务端口不一致，本地调试、前后端分离项目
 * 注意：开发环境使用；生产环境也可以保留，或者交给Nginx处理跨域
 */
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    /**
     * 重写跨域映射规则
     * @param registry 跨域注册器
     */
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")               // 对所有接口路径生效 /**代表所有
                .allowedOrigins("http://localhost:80")  // 允许访问的前端源地址（协议+域名+端口），多个用逗号分隔
                // .allowedOrigins("*")  // 不推荐*，*不能配合allowCredentials(true)携带cookie/token凭证
                .allowedMethods("GET","POST","PUT","DELETE","OPTIONS") // 允许的请求方式，OPTIONS是预检请求
                .allowCredentials(true)           // 是否允许携带凭证(cookie、session、token)
                .maxAge(3600)                     // 预检请求有效期，单位秒，1小时内不再重复发送OPTIONS预检
                .allowedHeaders("*");             // 允许所有请求头
    }
}