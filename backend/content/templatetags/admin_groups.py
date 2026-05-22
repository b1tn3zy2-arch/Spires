from django import template
from django.utils.translation import gettext_lazy as _

register = template.Library()

MODEL_GROUPS = {
    _('General'): [
        'SiteSettings', 'SiteContent', 'ContactMessage',
    ],
    _('Home Page'): [
        'Advantage', 'CompanyStat',
    ],
    _('Technology'): [
        'Technology', 'TechnologyStep', 'OperatingCondition',
        'Compatibility', 'ComparisonRow', 'Certificate',
    ],
    _('Solutions'): [
        'Solution', 'SolutionAdvantage',
    ],
    _('Materials'): [
        'MaterialCategory', 'Material',
    ],
    _('Training'): [
        'Training', 'TrainingFormat', 'TrainingBenefit', 'TrainingSupport',
    ],
    _('Cases'): [
        'Case',
    ],
    _('Articles'): [
        'Article',
    ],
    _('Reviews'): [
        'Review',
    ],
    _('FAQ'): [
        'FAQ',
    ],
    _('Contacts'): [
        'Distributor',
    ],
}

GROUP_ICONS = {
    'General': 'fas fa-cog',
    'Home Page': 'fas fa-home',
    'Technology': 'fas fa-microchip',
    'Solutions': 'fas fa-lightbulb',
    'Materials': 'fas fa-cube',
    'Training': 'fas fa-graduation-cap',
    'Cases': 'fas fa-briefcase',
    'Articles': 'fas fa-newspaper',
    'Reviews': 'fas fa-comment',
    'FAQ': 'fas fa-question-circle',
    'Contacts': 'fas fa-building',
}


@register.simple_tag(takes_context=True)
def admin_groups(context):
    app_list = context.get('app_list', [])
    grouped = []

    for app in app_list:
        model_map = {}
        for model in app['models']:
            model_map[model['object_name']] = model

        for group_name, model_names in MODEL_GROUPS.items():
            models = []
            for name in model_names:
                if name in model_map:
                    models.append(model_map[name])
            if models:
                icon = GROUP_ICONS.get(group_name, 'fas fa-circle')
                grouped.append({
                    'name': group_name,
                    'models': models,
                    'icon': icon,
                })

    return grouped
