package cn.wolfcode.domain;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

/**
 * Weather 天气实体类。 用于与数据库进行数据传输交互。
 *
 * @Getter @Setter 是 lombok =》 可以帮我们自动将属性生成对应共有的 Getter Setter 方法。
 */
@Getter
@Setter
@ToString
public class ProvinceCity {
    private Long id;            // 虚拟id
    private String cityName;    // 城市名称
    private String cityId;      // 城市id
    private Long parentId;      // 父级id
}
