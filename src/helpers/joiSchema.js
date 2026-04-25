const Joi = require('joi');

const menuValidate = (data) => {
    const schema = Joi.object({
        name: Joi.string().min(3).required().messages({
            'string.empty': 'Tên món không được để trống',
            'string.min': 'Tên món phải từ {#limit} ký tự trở lên',
            'any.required': 'Tên món là bắt buộc'
        }),
        
        price: Joi.number().positive().required().messages({
            'number.base': 'Giá tiền phải là con số',
            'number.positive': 'Giá tiền phải lớn hơn 0',
            'any.required': 'Giá tiền là bắt buộc'
        }),
        
        category: Joi.string()
            .valid('Đồ uống', 'Bánh ngọt', 'Đồ ăn', 'Combo')
            .required()
            .messages({
                'any.only': 'Danh mục phải thuộc: Đồ uống, Bánh ngọt, Đồ ăn hoặc Combo',
                'any.required': 'Danh mục là bắt buộc'
            }),
        
        imageUrl: Joi.string().required().messages({
            'string.empty': 'Vui lòng nhập URL ảnh minh họa',
            'any.required': 'Ảnh minh họa là bắt buộc'
        }),
        
        description: Joi.string().allow('', null).messages({
            'string.base': 'Mô tả phải là chuỗi văn bản'
        })
    });

    return schema.validate(data);
};

module.exports = { menuValidate };